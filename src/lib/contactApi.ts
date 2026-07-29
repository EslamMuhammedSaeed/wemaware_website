const DEFAULT_ENDPOINT = "https://wemawareapi.com/api/contact";

const CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_API_URL?.trim() || DEFAULT_ENDPOINT;

export interface PilotApplicationPayload {
  submission_type: "pilot_access_application";
  form_version: "pilot_access_v1";

  full_name: string;
  work_email: string;

  company_name: string;
  company_website_url: string;

  primary_country_code: string;

  lender_type_id: string;
  operating_model_id: string;

  estimated_monthly_loan_applications: number;
  average_sme_loan_size_range: string;

  target_launch_timeline_id: string;
  integration_requirements: string;
}

export type PilotApplicationFieldErrors = Partial<
  Record<keyof PilotApplicationPayload, string[]>
>;

export type PilotApplicationResult =
  | {
      ok: true;
      message: string;
    }
  | {
      ok: false;
      kind: "validation";
      errors: PilotApplicationFieldErrors;
      message: string;
    }
  | {
      ok: false;
      kind: "rate_limit";
      message: string;
      retryAfter?: number;
    }
  | {
      ok: false;
      kind: "server";
      message: string;
    }
  | {
      ok: false;
      kind: "network";
      message: string;
    };

const GENERIC_ERROR = "Something went wrong. Please try again later.";

function buildBody(payload: PilotApplicationPayload): PilotApplicationPayload {
  return {
    submission_type: payload.submission_type,
    form_version: payload.form_version,

    full_name: payload.full_name.trim(),
    work_email: payload.work_email.trim().toLowerCase(),

    company_name: payload.company_name.trim(),
    company_website_url: payload.company_website_url.trim(),

    primary_country_code: payload.primary_country_code.trim().toUpperCase(),

    lender_type_id: payload.lender_type_id,
    operating_model_id: payload.operating_model_id,

    estimated_monthly_loan_applications:
      payload.estimated_monthly_loan_applications,

    average_sme_loan_size_range: payload.average_sme_loan_size_range.trim(),

    target_launch_timeline_id: payload.target_launch_timeline_id,

    integration_requirements: payload.integration_requirements.trim(),
  };
}

export async function submitPilotApplication(
  payload: PilotApplicationPayload,
  signal?: AbortSignal
): Promise<PilotApplicationResult> {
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
    return {
      ok: false,
      kind: "network",
      message:
        "We couldn't reach the server. Check your connection and try again.",
    };
  }

  const data = await response.json().catch(() => null);

  if (response.ok) {
    return {
      ok: true,
      message:
        (data && typeof data.message === "string" && data.message) ||
        "Your pilot application has been submitted successfully.",
    };
  }

  if (response.status === 422) {
    return {
      ok: false,
      kind: "validation",
      errors: (data?.errors as PilotApplicationFieldErrors) ?? {},
      message:
        (data && typeof data.message === "string" && data.message) ||
        "Please correct the highlighted fields and try again.",
    };
  }

  if (response.status === 429) {
    const retryAfterHeader = response.headers.get("Retry-After");

    const retryAfter = retryAfterHeader ? Number(retryAfterHeader) : undefined;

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
      (data && typeof data.message === "string" && data.message) ||
      GENERIC_ERROR,
  };
}
