import { ROOM_CATEGORIES } from "@/data/hotel";

export interface ReservationInput {
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  roomCategoryId: string;
  fullName: string;
  email: string;
  phone: string;
  specialRequests?: string;
}

export interface ValidationResult {
  ok: boolean;
  errors: Record<string, string>;
  data?: ReservationInput & {
    nights: number;
    roomCategoryName: string;
  };
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;

export function parseIsoDate(value: string): Date | null {
  if (!DATE_RE.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== m - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseIsoDate(checkIn);
  const end = parseIsoDate(checkOut);
  if (!start || !end) return 0;
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export function sanitizeText(value: unknown, maxLen = 200): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

export function validateReservationPayload(raw: unknown): ValidationResult {
  const errors: Record<string, string> = {};
  if (!raw || typeof raw !== "object") {
    return { ok: false, errors: { form: "Invalid reservation payload." } };
  }

  const body = raw as Record<string, unknown>;
  const checkIn = sanitizeText(body.checkIn, 20);
  const checkOut = sanitizeText(body.checkOut, 20);
  const guests = Number(body.guests);
  const rooms = Number(body.rooms);
  const roomCategoryId = sanitizeText(body.roomCategoryId, 40);
  const fullName = sanitizeText(body.fullName, 120);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const phone = sanitizeText(body.phone, 30);
  const specialRequests = sanitizeText(body.specialRequests, 1000);

  const checkInDate = parseIsoDate(checkIn);
  const checkOutDate = parseIsoDate(checkOut);
  const todayDate = parseIsoDate(getTodayIso());

  if (!checkInDate) {
    errors.checkIn = "Please choose a valid check-in date.";
  } else if (todayDate && checkInDate < todayDate) {
    errors.checkIn = "Check-in date cannot be in the past.";
  }

  if (!checkOutDate) {
    errors.checkOut = "Please choose a valid check-out date.";
  }

  let nights = 0;
  if (checkInDate && checkOutDate) {
    nights = Math.round(
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (nights < 1) {
      errors.checkOut = "Check-out must be at least 1 night after check-in.";
    } else if (nights > 30) {
      errors.checkOut = "Online reservation requests support up to 30 nights.";
    }
  }

  if (!Number.isInteger(guests) || guests < 1 || guests > 12) {
    errors.guests = "Guests must be between 1 and 12.";
  }

  if (!Number.isInteger(rooms) || rooms < 1 || rooms > 6) {
    errors.rooms = "Rooms must be between 1 and 6.";
  }

  const matchedRoom = ROOM_CATEGORIES.find((r) => r.id === roomCategoryId);
  const roomCategoryName =
    roomCategoryId === "flexible"
      ? "Best Available Category"
      : matchedRoom?.name ?? "";

  if (!roomCategoryName) {
    errors.roomCategoryId = "Please select a valid room category.";
  }

  if (fullName.length < 2) {
    errors.fullName = "Please enter the primary guest's full name.";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!PHONE_RE.test(phone)) {
    errors.phone = "Please enter a valid contact phone number.";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: {},
    data: {
      checkIn,
      checkOut,
      guests,
      rooms,
      roomCategoryId,
      roomCategoryName,
      nights,
      fullName,
      email,
      phone,
      specialRequests,
    },
  };
}

