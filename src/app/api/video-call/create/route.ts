import { NextResponse } from "next/server";
import {
  type CreateVideoCallRequest,
  type VideoCallProvider,
  isVideoCallProvider,
} from "@/lib/video-call";
import {
  createGoogleMeetEvent,
  createZoomMeeting,
} from "@/lib/video-call.server";

export async function POST(request: Request) {
  try {
    const body: CreateVideoCallRequest = await request.json();
    const { provider, sessionId, therapistName, clientName, dateTime, duration } =
      body;

    // Validate required fields
    if (!provider || !sessionId || !therapistName || !clientName || !dateTime || !duration) {
      return NextResponse.json(
        { error: "Missing required fields: provider, sessionId, therapistName, clientName, dateTime, duration" },
        { status: 400 }
      );
    }

    // Validate provider
    if (!isVideoCallProvider(provider)) {
      return NextResponse.json(
        { error: `Invalid provider. Must be "google_meet" or "zoom". Received: "${provider}"` },
        { status: 400 }
      );
    }

    // Validate dateTime is parseable
    const parsedDate = new Date(dateTime);
    if (isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        { error: "Invalid dateTime format. Provide a valid ISO 8601 date string." },
        { status: 400 }
      );
    }

    // Validate duration is a positive number
    if (typeof duration !== "number" || duration <= 0) {
      return NextResponse.json(
        { error: "Duration must be a positive number (in minutes)." },
        { status: 400 }
      );
    }

    // Create the video call based on provider
    const videoCallRequest: CreateVideoCallRequest = {
      provider,
      sessionId,
      therapistName,
      clientName,
      dateTime,
      duration,
    };

    let result;

    if (provider === "google_meet") {
      result = await createGoogleMeetEvent(videoCallRequest);
    } else {
      result = await createZoomMeeting(videoCallRequest);
    }

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error("[video-call/create] Error creating video call:", error);
    return NextResponse.json(
      { error: "Failed to create video call" },
      { status: 500 }
    );
  }
}
