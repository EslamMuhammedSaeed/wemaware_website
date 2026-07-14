const DEFAULT_ENDPOINT = "https://wemawareapi.com/api/contact";

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_API_URL?.trim() || DEFAULT_ENDPOINT;

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  phone?: string;
  company_name?: string;
}

export type ContactFieldErrors = Partial<
  Record<keyof ContactPayload, string[]>
>;

export type ContactResult =
  | { ok: true; message: string }
  | { ok: false; kind: "validation"; errors: ContactFieldErrors; message: string }
  | { ok: false; kind: "rate_limit"; message: string; retryAfter?: number }
  | { ok: false; kind: "server"; message: string }
  | { ok: false; kind: "network"; message: string };

const GENERIC_ERROR = "Something went wrong. Please try again later.";

/**
 * Builds the request body, omitting optional fields when empty so the backend
 * never receives blank strings. The honeypot `website` field is intentionally
 * never sent for real submissions.
 */
function buildBody(payload: ContactPayload): Record<string, string> {
  const body: Record<string, string> = {
    name: payload.name,
    email: payload.email,
    message: payload.message,
  };

  if (payload.phone?.trim()) body.phone = payload.phone.trim();
  if (payload.company_name?.trim()) body.company_name = payload.company_name.trim();

  return body;
}

export async function submitContact(
  payload: ContactPayload,
  signal?: AbortSignal
): Promise<ContactResult> {
  let response: Response;

  try {
    response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(buildBody(payload)),
      signal,
    });
  } catch {
    // Network failure, CORS error, or aborted request.
    return {
      ok: false,
      kind: "network",
      message: "We couldn't reach the server. Check your connection and try again.",
    };
  }

  const data = await response.json().catch(() => null);

  if (response.ok) {
    return {
      ok: true,
      message:
        (data && typeof data.message === "string" && data.message) ||
        "Your message has been sent successfully.",
    };
  }

  if (response.status === 422) {
    return {
      ok: false,
      kind: "validation",
      errors: (data?.errors as ContactFieldErrors) ?? {},
      message:
        (data && typeof data.message === "string" && data.message) ||
        "Please correct the highlighted fields and try again.",
    };
  }

  if (response.status === 429) {
    const header = response.headers.get("Retry-After");
    const retryAfter = header ? Number(header) : undefined;
    return {
      ok: false,
      kind: "rate_limit",
      message: "Too many attempts. Please wait a moment and try again.",
      retryAfter: Number.isFinite(retryAfter) ? retryAfter : undefined,
    };
  }

  return {
    ok: false,
    kind: "server",
    message:
      (data && typeof data.message === "string" && data.message) || GENERIC_ERROR,
  };
}
