import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { mood, note } = body;

    const checkin = await db.dailyCheckin.create({
      data: {
        userId: "demo",
        mood: mood || null,
        note: note || null,
      },
    });

    return NextResponse.json(checkin, { status: 201 });
  } catch (error) {
    console.error("Error saving check-in:", error);
    return NextResponse.json(
      { error: "Failed to save check-in" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const checkins = await db.dailyCheckin.findMany({
      where: { userId: "demo" },
      orderBy: { createdAt: "desc" },
      take: 7,
    });
    return NextResponse.json(checkins);
  } catch (error) {
    console.error("Error fetching check-ins:", error);
    return NextResponse.json([]);
  }
}
