// Gemsweb Digital Video Call Server Utilities
// Server-only functions using Node-internal libraries and Google APIs

import { google } from 'googleapis';
import { CreateVideoCallRequest, VideoCallResponse, generateGoogleMeetLink, generateMeetingId, generateZoomLink } from './video-call';

/**
 * Create a Google Meet via Google Calendar API
 */
export async function createGoogleMeetEvent(
  request: CreateVideoCallRequest,
  accessToken?: string
): Promise<VideoCallResponse> {
  const auth = new google.auth.OAuth2();
  if (accessToken) {
    auth.setCredentials({ access_token: accessToken });
  }

  const calendar = google.calendar({ version: 'v3', auth });
  
  const startDateTime = new Date(request.dateTime);
  const endDateTime = new Date(startDateTime.getTime() + request.duration * 60000);

  try {
    const event = await calendar.events.insert({
      calendarId: 'primary',
      requestBody: {
        summary: `BetterMinds Session: ${request.therapistName} & ${request.clientName}`,
        description: `Therapy session scheduled via BetterMinds. Session ID: ${request.sessionId}`,
        start: { dateTime: startDateTime.toISOString() },
        end: { dateTime: endDateTime.toISOString() },
        conferenceData: {
          createRequest: {
            requestId: crypto.randomUUID(),
            conferenceSolutionKey: { type: 'hangoutsMeet' },
          },
        },
      },
      conferenceDataVersion: 1,
    });

    return {
      meetingLink: event.data.hangoutLink!,
      provider: "google_meet",
      meetingId: event.data.id!,
    };
  } catch (error) {
    console.error("Error creating Google Meet event:", error);
    // Fallback to mock for dev if API fails
    const link = generateGoogleMeetLink();
    const meetingId = generateMeetingId("google_meet");

    return {
      meetingLink: link,
      provider: "google_meet",
      meetingId,
    };
  }
}

/**
 * Create a Zoom meeting via Server-to-Server OAuth
 */
export async function createZoomMeeting(
  _request: CreateVideoCallRequest
): Promise<VideoCallResponse> {
  // Check if real Zoom credentials are available
  if (
    process.env.ZOOM_ACCOUNT_ID &&
    process.env.ZOOM_CLIENT_ID &&
    process.env.ZOOM_CLIENT_SECRET
  ) {
    // TODO: Implement real Zoom Server-to-Server OAuth integration
    console.info(
      "[video-call] Zoom credentials detected but integration not yet implemented. Using mock."
    );
  }

  // Development fallback
  const { link, password } = generateZoomLink();
  const meetingId = generateMeetingId("zoom");

  return {
    meetingLink: link,
    provider: "zoom",
    meetingId,
    password,
  };
}
