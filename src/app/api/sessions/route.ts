import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { createGoogleMeetEvent } from "@/lib/video-call.server";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const sessions = await db.therapySession.findMany({
      where: {
        clientId: session.user.id
      },
      include: {
        therapist: true,
      },
      orderBy: { dateTime: "asc" },
    });
    return NextResponse.json(sessions);
  } catch (error) {
    console.error("Error fetching sessions:", error);
    return NextResponse.json(
      { error: "Failed to fetch sessions" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { therapistId, dateTime, mode } = body;

    if (!therapistId || !dateTime || !mode) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Get the therapist details
    const therapistProfile = await db.therapistProfile.findUnique({
      where: { id: therapistId },
    });

    if (!therapistProfile) {
      return NextResponse.json({ error: "Therapist not found" }, { status: 404 });
    }

    // 1. Generate Video Call Link using Google Calendar API (or fallback)
    let meetingLink = "";
    let meetingProvider = "google_meet";
    let meetingId = "";

    if (mode === "Video Call") {
      const videoResponse = await createGoogleMeetEvent({
        provider: "google_meet",
        sessionId: `temp-${Date.now()}`,
        therapistName: therapistProfile.title || "Therapist",
        clientName: session.user.name || "Client",
        dateTime,
        duration: 50,
      });

      meetingLink = videoResponse.meetingLink;
      meetingProvider = videoResponse.provider;
      meetingId = videoResponse.meetingId;
    }

    // 2. Save Session to Database
    const therapySession = await db.therapySession.create({
      data: {
        clientId: session.user.id,
        therapistId,
        dateTime: new Date(dateTime),
        mode,
        status: "pending",
        meetingLink: meetingLink || null,
        meetingProvider: meetingProvider || null,
        meetingId: meetingId || null,
      },
      include: {
        therapist: true,
      },
    });

    return NextResponse.json(therapySession, { status: 201 });
  } catch (error) {
    console.error("Error creating session:", error);
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}
