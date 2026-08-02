import type { AnalyticsEventPayload, AnalyticsSession } from "./analyticsTypes";

const DEFAULT_SESSION_ENDPOINT = "https://httpbin.org/uuid";

const DEFAULT_EVENT_ENDPOINT = "https://httpbin.org/post";

const SESSION_ENDPOINT =
  import.meta.env.VITE_ANALYTICS_SESSION_URL?.trim() ||
  DEFAULT_SESSION_ENDPOINT;

const EVENT_ENDPOINT =
  import.meta.env.VITE_ANALYTICS_EVENT_URL?.trim() || DEFAULT_EVENT_ENDPOINT;

interface AnalyticsBootstrapResponse {
  /*
   * Expected from the real backend.
   */
  tracking_session_id?: string;
  tracking_token?: string;
  tracking_enabled?: boolean;
  expires_at?: string;

  /*
   * Returned by the temporary httpbin GET endpoint.
   */
  uuid?: string;
}

export async function requestAnalyticsSession(): Promise<AnalyticsSession> {
  const response = await fetch(SESSION_ENDPOINT, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Analytics session request failed with status ${response.status}.`
    );
  }

  const data = (await response.json()) as AnalyticsBootstrapResponse;

  /*
   * The real API should return tracking_session_id.
   * The temporary API returns uuid.
   */
  const trackingSessionId =
    data.tracking_session_id?.trim() || data.uuid?.trim();

  if (!trackingSessionId) {
    throw new Error("Analytics session response did not contain a session ID.");
  }

  return {
    trackingSessionId,
    trackingToken: data.tracking_token,
    trackingEnabled: data.tracking_enabled ?? true,
    expiresAt: data.expires_at,
  };
}

export async function postAnalyticsEvent(
  payload: AnalyticsEventPayload,
  trackingToken?: string
): Promise<void> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  if (trackingToken) {
    headers["X-Tracking-Token"] = trackingToken;
  }

  const response = await fetch(EVENT_ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),

    /*
     * Gives the browser a chance to finish the request
     * when the user immediately follows a link.
     */
    keepalive: true,
  });

  if (!response.ok) {
    throw new Error(
      `Analytics event request failed with status ${response.status}.`
    );
  }
}
