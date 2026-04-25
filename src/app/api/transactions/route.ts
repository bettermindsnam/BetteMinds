import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/transactions — List transactions with optional filters
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const therapistId = searchParams.get("therapistId");
    const clientId = searchParams.get("clientId");
    const payoutStatus = searchParams.get("payoutStatus");
    const eftStatus = searchParams.get("eftStatus");

    const where: Record<string, unknown> = {};
    if (therapistId) where.therapistId = therapistId;
    if (clientId) where.clientId = clientId;
    if (payoutStatus) where.payoutStatus = payoutStatus;
    if (eftStatus) where.eftStatus = eftStatus;

    const transactions = await db.transaction.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include: {
        session: {
          select: {
            id: true,
            dateTime: true,
            mode: true,
            status: true,
          },
        },
      },
    });

    return NextResponse.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    return NextResponse.json(
      { error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}

// POST /api/transactions — Create a new transaction (when booking is confirmed)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sessionId, clientId, therapistId, referenceId, amount, serviceFeePercent = 5 } = body;

    if (!sessionId || !clientId || !therapistId || !referenceId || !amount) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Calculate fees
    const totalAmount = Math.round(amount * 100); // Convert to cents
    const serviceFee = Math.round(totalAmount * (serviceFeePercent / 100));
    const therapistPayout = totalAmount - serviceFee;

    const transaction = await db.transaction.create({
      data: {
        sessionId,
        clientId,
        therapistId,
        referenceId,
        amount: totalAmount,
        serviceFee,
        therapistPayout,
        eftStatus: "pending",
        payoutStatus: "unclaimed",
      },
    });

    return NextResponse.json(transaction, { status: 201 });
  } catch (error) {
    console.error("Error creating transaction:", error);
    return NextResponse.json(
      { error: "Failed to create transaction" },
      { status: 500 }
    );
  }
}
