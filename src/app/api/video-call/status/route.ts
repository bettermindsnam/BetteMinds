import { NextResponse } from "next/server";
import type { MeetingStatus } from "@/lib/video-call";

// In-memory store for meeting statuses (dev only)
// In production, this would be persisted in the database
const meetingStatusStore = new Map<string, MeetingStatus>();

function getOrCreateMeetingStatus(meetingId: string): MeetingStatus {
  const existing = meetingStatusStore.get(meetingId);
  if (existing) {
    return existing;
  }

  // Generate mock status based on meetingId
  // For development: derive status deterministically from the meetingId
  const hash = meetingId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const statusOptions: MeetingStatus["status"][] = ["pending", "active", "completed"];
  const derivedStatus = statusOptions[hash % statusOptions.length];

  const isZoom = meetingId.includes("ZM");

  const mockStatus: MeetingStatus = {
    meetingId,
    status: derivedStatus,
    provider: isZoom ? "zoom" : "google_meet",
    meetingLink: isZoom
      ? `https://zoom.us/j/BM${meetingId.replace(/[^0-9]/g, "").slice(0, 9)}`
      : `https://meet.google.com/gd-${meetingId.slice(-3)}-${meetingId.slice(-7, -3)}-${meetingId.slice(-10, -7)}`,
    ...(derivedStatus === "active" && {
      startedAt: new Date().toISOString(),
      participantCount: 2,
    }),
    ...(derivedStatus === "completed" && {
      startedAt: new Date(Date.now() - 3600000).toISOString(),
      endedAt: new Date(Date.now() - 1800000).toISOString(),
      participantCount: 2,
    }),
  };

  meetingStatusStore.set(meetingId, mockStatus);
  return mockStatus;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const meetingId = searchParams.get("meetingId");

    if (!meetingId) {
      return NextResponse.json(
        { error: "Missing required query parameter: meetingId" },
        { status: 400 }
      );
    }

    // In production, this would query the database or the provider's API
    // For now, return mock data
    const status = getOrCreateMeetingStatus(meetingId);

    return NextResponse.json(status);
  } catch (error) {
    console.error("[video-call/status] Error fetching meeting status:", error);
    return NextResponse.json(
      { error: "Failed to fetch meeting status" },
      { status: 500 }
    );
  }
}

