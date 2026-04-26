// Gemsweb Digital Video Call Utilities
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
 * Format: gd-{provider prefix}-{random alphanumeric}-{timestamp suffix}
 */
export function generateMeetingId(provider: VideoCallProvider): string {
  const prefix = provider === "google_meet" ? "GM" : "ZM";
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const randomPart = Array.from({ length: 6 }, () =>
    chars.charAt(Math.floor(Math.random() * chars.length))
  ).join("");
  const timestamp = Date.now().toString(36).toUpperCase().slice(-4);
  return `gd-${prefix}-${randomPart}-${timestamp}`;
}

// ─── Mock Link Generators (Dev Fallbacks) ────────────────────────────────────

/**
 * Generate a mock Google Meet link for development
 * Format: https://meet.google.com/gd-xxx-xxx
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

  return `https://meet.google.com/gd-${part1}-${part2}-${part3}`;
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
 * Note: Implementation moved to video-call.server.ts for SSR compatibility
 */

/**
 * Create a Zoom meeting via Server-to-Server OAuth
 * Note: Implementation moved to video-call.server.ts for SSR compatibility
 */



