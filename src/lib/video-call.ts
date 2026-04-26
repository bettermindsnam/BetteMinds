// BetterMinds Video Call Utilities
// Supports Google Meet and Zoom with graceful dev fallbacks
// Ready for real API integration when credentials are added

// ─── Types ───────────────────────────────────────────────────────────────────

export type VideoCallProvider = "google_meet" | "zoom";

export interface VideoCallResponse {
  meetingLink: string;
  provider: VideoCallProvider;
  meetingId: string;
  password?: string;
}

export interface CreateVideoCallRequest {
  provider: VideoCallProvider;
  sessionId: string;
  therapistName: string;
  clientName: string;
  dateTime: string;
  duration: number;
}

export interface MeetingStatus {
  meetingId: string;
  status: "pending" | "active" | "completed" | "cancelled";
  provider: VideoCallProvider;
  meetingLink: string;
  startedAt?: string;
  endedAt?: string;
  participantCount?: number;
}

// ─── Video Call Modes ────────────────────────────────────────────────────────

const VIDEO_CALL_MODES = ["video call", "video", "online", "virtual"] as const;

/**
 * Check if a session mode requires a video link
 */
export function isVideoCallMode(mode: string): boolean {
  const normalized = mode.toLowerCase().trim();
  return VIDEO_CALL_MODES.some(
    (vcMode) => normalized === vcMode || normalized.includes(vcMode)
  );
}

// ─── Provider Labels ─────────────────────────────────────────────────────────

const PROVIDER_LABELS: Record<VideoCallProvider, string> = {
  google_meet: "Google Meet",
  zoom: "Zoom",
};

/**
 * Get display label for a video call provider
 */
export function getVideoProviderLabel(provider: string): string {
  if (isVideoCallProvider(provider)) {
    return PROVIDER_LABELS[provider];
  }
  return provider;
}

/**
 * Type guard for VideoCallProvider
 */
export function isVideoCallProvider(
  provider: string
): provider is VideoCallProvider {
  return provider === "google_meet" || provider === "zoom";
}

// ─── ID Generation ───────────────────────────────────────────────────────────

/**
 * Generate a unique meeting ID
 * Format: BM-{provider prefix}-{random alphanumeric}-{timestamp suffix}
 */
export function generateMeetingId(provider: VideoCallProvider): string {
  const prefix = provider === "google_meet" ? "GM" : "ZM";
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const randomPart = Array.from({ length: 6 }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join("");
  const timestamp = Date.now().toString(36).toUpperCase().slice(-4);
  return `BM-${prefix}-${randomPart}-${timestamp}`;
}

// ─── Mock Link Generators (Dev Fallbacks) ────────────────────────────────────

/**
 * Generate a mock Google Meet link for development
 * Format: https://meet.google.com/bm-xxx-xxx
 *
 * When real credentials are available, replace with Google Calendar API:
 * 1. Use OAuth2 service account credentials
 * 2. Create a Calendar event with conferenceData (createLink mode)
 * 3. Extract the hangoutLink from the response
 */
export function generateGoogleMeetLink(): string {
  const alpha = "abcdefghijklmnopqrstuvwxyz";
  const numeric = "0123456789";

  const seg = (length: number, charset: string): string =>
    Array.from({ length }, () =>
      charset.charAt(Math.floor(Math.random() * charset.length))
    ).join("");

  // Google Meet format: xxx-xxx-xxx (3-4-3 lowercase alphanumeric)
  const part1 = seg(3, alpha + numeric);
  const part2 = seg(4, alpha + numeric);
  const part3 = seg(3, alpha + numeric);

  return `https://meet.google.com/bm-${part1}-${part2}-${part3}`;
}

/**
 * Generate a mock Zoom meeting link for development
 * Format: https://zoom.us/j/BMXXXXXXXXX
 *
 * When real credentials are available, replace with Zoom Server-to-Server OAuth:
 * 1. Obtain access token via Server-to-Server OAuth app
 * 2. POST to https://api.zoom.us/v2/users/{userId}/meetings
 * 3. Extract join_url and password from the response
 */
export function generateZoomLink(): {
  link: string;
  password: string;
} {
  const digits = "0123456789";
  const meetingNumber = Array.from({ length: 9 }, () =>
    digits.charAt(Math.floor(Math.random() * digits.length))
  ).join("");

  // Zoom password: 6-10 alphanumeric characters
  const alpha = "abcdefghijklmnopqrstuvwxyz";
  const passwordChars = Array.from({ length: 8 }, () =>
    (alpha + digits).charAt(
      Math.floor(Math.random() * (alpha + digits).length)
    )
  ).join("");

  return {
    link: `https://zoom.us/j/BM${meetingNumber}`,
    password: passwordChars,
  };
}

// ─── Real API Integration Placeholders ───────────────────────────────────────

/**
 * Create a Google Meet via Google Calendar API
 * TODO: Implement when OAuth2 service account credentials are configured
 *
 * Required environment variables:
 * - GOOGLE_CLIENT_EMAIL: Service account email
 * - GOOGLE_PRIVATE_KEY: Service account private key
 * - GOOGLE_CALENDAR_ID: Calendar ID for scheduling
 *
 * Example implementation:
 * ```typescript
 * import { google } from 'googleapis';
 *
 * const auth = new google.auth.JWT(
 *   process.env.GOOGLE_CLIENT_EMAIL,
 *   undefined,
 *   process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
 *   ['https://www.googleapis.com/auth/calendar']
 * );
 *
 * const calendar = google.calendar({ version: 'v3', auth });
 * const event = await calendar.events.insert({
 *   calendarId: process.env.GOOGLE_CALENDAR_ID!,
 *   requestBody: {
 *     summary: `BetterMinds Session: ${therapistName} & ${clientName}`,
 *     start: { dateTime: dateTime },
 *     end: { dateTime: endDateTime },
 *     conferenceData: {
 *       createRequest: {
 *         requestId: crypto.randomUUID(),
 *         conferenceSolutionKey: { type: 'hangoutsMeet' },
 *       },
 *     },
 *   },
 *   conferenceDataVersion: 1,
 * });
 *
 * return event.data.hangoutLink!;
 * ```
 */
export async function createGoogleMeetEvent(
  _request: CreateVideoCallRequest
): Promise<VideoCallResponse> {
  // Check if real Google credentials are available
  if (
    process.env.GOOGLE_CLIENT_EMAIL &&
    process.env.GOOGLE_PRIVATE_KEY &&
    process.env.GOOGLE_CALENDAR_ID
  ) {
    // TODO: Implement real Google Calendar API integration
    // For now, fall through to mock
    console.info(
      "[video-call] Google credentials detected but integration not yet implemented. Using mock."
    );
  }

  // Development fallback
  const link = generateGoogleMeetLink();
  const meetingId = generateMeetingId("google_meet");

  return {
    meetingLink: link,
    provider: "google_meet",
    meetingId,
  };
}

/**
 * Create a Zoom meeting via Server-to-Server OAuth
 * TODO: Implement when Zoom OAuth credentials are configured
 *
 * Required environment variables:
 * - ZOOM_ACCOUNT_ID: Zoom account ID
 * - ZOOM_CLIENT_ID: Server-to-Server OAuth client ID
 * - ZOOM_CLIENT_SECRET: Server-to-Server OAuth client secret
 *
 * Example implementation:
 * ```typescript
 * // Step 1: Get access token
 * const tokenResponse = await fetch('https://zoom.us/oauth/token', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
 *   body: new URLSearchParams({
 *     grant_type: 'account_credentials',
 *     account_id: process.env.ZOOM_ACCOUNT_ID!,
 *   }),
 *   auth: `${process.env.ZOOM_CLIENT_ID}:${process.env.ZOOM_CLIENT_SECRET}`,
 * });
 * const { access_token } = await tokenResponse.json();
 *
 * // Step 2: Create meeting
 * const meetingResponse = await fetch(`https://api.zoom.us/v2/users/me/meetings`, {
 *   method: 'POST',
 *   headers: {
 *     Authorization: `Bearer ${access_token}`,
 *     'Content-Type': 'application/json',
 *   },
 *   body: JSON.stringify({
 *     topic: `BetterMinds Session: ${therapistName} & ${clientName}`,
 *     type: 2, // Scheduled meeting
 *     start_time: dateTime,
 *     duration: duration,
 *     settings: {
 *       join_before_host: false,
 *       waiting_room: true,
 *       mute_upon_entry: true,
 *     },
 *   }),
 * });
 * const meeting = await meetingResponse.json();
 *
 * return {
 *   meetingLink: meeting.join_url,
 *   meetingId: `BM-ZM-${meeting.id}`,
 *   password: meeting.password,
 * };
 * ```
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
    // For now, fall through to mock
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
