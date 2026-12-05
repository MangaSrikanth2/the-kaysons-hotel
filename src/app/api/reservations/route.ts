import { NextRequest, NextResponse } from "next/server";
import {
  createReservationRequest,
  findReservationByReferenceAndEmail,
} from "@/lib/reservations";
import { validateReservationPayload } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json();
    const validated = validateReservationPayload(rawBody);

    if (!validated.ok || !validated.data) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          errors: validated.errors,
        },
        { status: 400 }
      );
    }

    const { reservation, notification } = await createReservationRequest(
      validated.data
    );

    return NextResponse.json(
      {
        ok: true,
        message:
          "Reservation request received. Our front-desk team will verify availability and contact you to confirm.",
        notice:
          "This is a reservation request only—not a confirmed booking. No payment has been collected.",
        reservation: {
          referenceCode: reservation.referenceCode,
          status: reservation.status,
          paymentCollected: reservation.paymentCollected,
          checkIn: reservation.checkIn,
          checkOut: reservation.checkOut,
          nights: reservation.nights,
          guests: reservation.guests,
          rooms: reservation.rooms,
          roomCategoryId: reservation.roomCategoryId,
          roomCategoryName: reservation.roomCategoryName,
          fullName: reservation.fullName,
          email: reservation.email,
          phone: reservation.phone,
          specialRequests: reservation.specialRequests,
          submittedAt: reservation.submittedAt,
        },
        managementNotification: {
          channel: notification.channel,
          deliveryStatus: notification.deliveryStatus,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create reservation request:", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not record your reservation request right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get("reference") ?? "";
  const email = searchParams.get("email") ?? "";

  if (!reference.trim() || !email.trim()) {
    return NextResponse.json(
      {
        ok: false,
        message: "Provide both reference code and email address to look up a request.",
      },
      { status: 400 }
    );
  }

  try {
    const match = await findReservationByReferenceAndEmail(reference, email);
    if (!match) {
      return NextResponse.json(
        {
          ok: false,
          message: "No matching reservation request was found for those details.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      reservation: {
        referenceCode: match.referenceCode,
        status: match.status,
        paymentCollected: match.paymentCollected,
        checkIn: match.checkIn,
        checkOut: match.checkOut,
        nights: match.nights,
        guests: match.guests,
        rooms: match.rooms,
        roomCategoryName: match.roomCategoryName,
        fullName: match.fullName,
        submittedAt: match.submittedAt,
      },
    });
  } catch (error) {
    console.error("Failed to look up reservation request:", error);
    return NextResponse.json(
      { ok: false, message: "Lookup failed. Please try again." },
      { status: 500 }
    );
  }
}

