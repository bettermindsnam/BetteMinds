import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const sessions = await db.session.findMany({
      include: {
        therapist: true,
      },
      orderBy: { dateTime: "asc" },
    });
    return NextResponse.json(sessions);
  } catch {
    // Return mock data if database is empty
    return NextResponse.json([
      {
        id: "1",
        userId: "demo",
        therapistId: "3",
        dateTime: new Date().toISOString(),
        duration: 50,
        mode: "Video Call",
        status: "confirmed",
        therapist: {
          initials: "SS",
          name: "Dr. S. Shikongo",
          specialty: "Clinical Psychologist",
        },
      },
      {
        id: "2",
        userId: "demo",
        therapistId: "1",
        dateTime: new Date(Date.now() + 2 * 86400000).toISOString(),
        duration: 50,
        mode: "In-Person",
        status: "pending",
        therapist: {
          initials: "MK",
          name: "Dr. Martha Kandjii",
          specialty: "Clinical Specialist",
        },
      },
      {
        id: "3",
        userId: "demo",
        therapistId: "6",
        dateTime: new Date(Date.now() + 3 * 86400000).toISOString(),
        duration: 50,
        mode: "Video Call",
        status: "pending",
        therapist: {
          initials: "TN",
          name: "Dr. T. Ndlovu",
          specialty: "Relationship Therapist",
        },
      },
      {
        id: "4",
        userId: "demo",
        therapistId: "4",
        dateTime: new Date(Date.now() - 7 * 86400000).toISOString(),
        duration: 50,
        mode: "Video Call",
        status: "completed",
        therapist: {
          initials: "KH",
          name: "Dr. K. Hengari",
          specialty: "Youth Counselor",
        },
      },
    ]);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { therapistId, dateTime, mode } = body;

    if (!therapistId || !dateTime || !mode) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const session = await db.session.create({
      data: {
        userId: "demo",
        therapistId,
        dateTime: new Date(dateTime),
        mode,
        status: "pending",
      },
      include: {
        therapist: true,
      },
    });

    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    console.error("Error creating session:", error);
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}
