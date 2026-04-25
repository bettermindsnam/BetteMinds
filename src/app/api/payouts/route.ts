import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/payouts — List payouts for a therapist
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const therapistId = searchParams.get("therapistId");
    const status = searchParams.get("status");

    const where: Record<string, unknown> = {};
    if (therapistId) where.therapistId = therapistId;
    if (status) where.status = status;

    const payouts = await db.payout.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(payouts);
  } catch (error) {
    console.error("Error fetching payouts:", error);
    return NextResponse.json(
      { error: "Failed to fetch payouts" },
      { status: 500 }
    );
  }
}

// POST /api/payouts — Create a weekly payout batch
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { therapistId, amount, periodStart, periodEnd } = body;

    if (!therapistId || !amount || !periodStart || !periodEnd) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const payout = await db.payout.create({
      data: {
        therapistId,
        amount: Math.round(amount * 100),
        status: "pending",
        periodStart: new Date(periodStart),
        periodEnd: new Date(periodEnd),
      },
    });

    return NextResponse.json(payout, { status: 201 });
  } catch (error) {
    console.error("Error creating payout:", error);
    return NextResponse.json(
      { error: "Failed to create payout" },
      { status: 500 }
    );
  }
}

// PATCH /api/payouts — Update payout status (settle)
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status, bankReference } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const payout = await db.payout.update({
      where: { id },
      data: {
        status,
        settledAt: status === "processed" ? new Date() : undefined,
        bankReference: bankReference || undefined,
      },
    });

    return NextResponse.json(payout);
  } catch (error) {
    console.error("Error updating payout:", error);
    return NextResponse.json(
      { error: "Failed to update payout" },
      { status: 500 }
    );
  }
}
