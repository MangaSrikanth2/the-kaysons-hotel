import { randomBytes } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ReservationInput } from "./validation";

export interface StoredReservationRequest extends ReservationInput {
  id: string;
  referenceCode: string;
  roomCategoryName: string;
  nights: number;
  status: "REQUEST_RECEIVED";
  paymentCollected: false;
  submittedAt: string;
}

export interface ManagementNotificationRecord {
  id: string;
  referenceCode: string;
  recipientRole: "Hotel Reservations Desk";
  channel: "internal_log" | "webhook";
  deliveryStatus: "logged" | "delivered" | "webhook_failed";
  summary: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const RESERVATIONS_FILE = path.join(DATA_DIR, "reservations.json");
const NOTIFICATIONS_FILE = path.join(DATA_DIR, "management-notifications.json");

let writeQueue: Promise<void> = Promise.resolve();

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

async function readJsonArray<T>(filePath: string): Promise<T[]> {
  try {
    const raw = await readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOENT") return [];
    throw err;
  }
}

async function atomicWriteJson(filePath: string, data: unknown): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const tempPath = `${filePath}.${randomBytes(4).toString("hex")}.tmp`;
  await writeFile(tempPath, JSON.stringify(data, null, 2), "utf8");
  await rename(tempPath, filePath);
}

function generateReferenceCode(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const suffix = randomBytes(2).toString("hex").toUpperCase();
  return `KYS-${y}${m}${d}-${suffix}`;
}

export async function createReservationRequest(
  input: ReservationInput & { nights: number; roomCategoryName: string }
): Promise<{
  reservation: StoredReservationRequest;
  notification: ManagementNotificationRecord;
}> {
  return withLock(async () => {
    const existing = await readJsonArray<StoredReservationRequest>(RESERVATIONS_FILE);
    const id = randomBytes(8).toString("hex");
    const referenceCode = generateReferenceCode();
    const submittedAt = new Date().toISOString();

    const reservation: StoredReservationRequest = {
      id,
      referenceCode,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      nights: input.nights,
      guests: input.guests,
      rooms: input.rooms,
      roomCategoryId: input.roomCategoryId,
      roomCategoryName: input.roomCategoryName,
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      specialRequests: input.specialRequests || "",
      status: "REQUEST_RECEIVED",
      paymentCollected: false,
      submittedAt,
    };

    existing.push(reservation);
    await atomicWriteJson(RESERVATIONS_FILE, existing);

    const notification = await dispatchManagementNotification(reservation);
    return { reservation, notification };
  });
}

async function dispatchManagementNotification(
  reservation: StoredReservationRequest
): Promise<ManagementNotificationRecord> {
  const summary = [
    `New Reservation Request ${reservation.referenceCode}`,
    `Guest: ${reservation.fullName} (${reservation.phone}, ${reservation.email})`,
    `Stay: ${reservation.checkIn} to ${reservation.checkOut} (${reservation.nights} night(s))`,
    `Selection: ${reservation.rooms}x ${reservation.roomCategoryName}, ${reservation.guests} guest(s)`,
    reservation.specialRequests ? `Notes: ${reservation.specialRequests}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  let channel: ManagementNotificationRecord["channel"] = "internal_log";
  let deliveryStatus: ManagementNotificationRecord["deliveryStatus"] = "logged";

  const webhookUrl = process.env.RESERVATION_WEBHOOK_URL;
  if (webhookUrl) {
    channel = "webhook";
    try {
      const resp = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: "reservation_request.created",
          reservation,
          summary,
        }),
      });
      deliveryStatus = resp.ok ? "delivered" : "webhook_failed";
    } catch {
      deliveryStatus = "webhook_failed";
    }
  }

  const record: ManagementNotificationRecord = {
    id: randomBytes(6).toString("hex"),
    referenceCode: reservation.referenceCode,
    recipientRole: "Hotel Reservations Desk",
    channel,
    deliveryStatus,
    summary,
    createdAt: new Date().toISOString(),
  };

  const notifications = await readJsonArray<ManagementNotificationRecord>(
    NOTIFICATIONS_FILE
  );
  notifications.push(record);
  await atomicWriteJson(NOTIFICATIONS_FILE, notifications);

  return record;
}

export async function findReservationByReferenceAndEmail(
  referenceCode: string,
  email: string
): Promise<StoredReservationRequest | null> {
  const existing = await readJsonArray<StoredReservationRequest>(RESERVATIONS_FILE);
  const normalizedRef = referenceCode.trim().toUpperCase();
  const normalizedEmail = email.trim().toLowerCase();
  return (
    existing.find(
      (item) =>
        item.referenceCode.toUpperCase() === normalizedRef &&
        item.email.toLowerCase() === normalizedEmail
    ) ?? null
  );
}

