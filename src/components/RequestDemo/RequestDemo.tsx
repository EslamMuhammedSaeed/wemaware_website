import {
  useEffect,
  useRef,
  useState,
  type ChangeEventHandler,
  type FormEvent,
} from "react";
import Reveal from "../Reveal";
import TermsModal from "../TermsModal/TermsModal";
import {
  submitPilotApplication,
  type PilotApplicationFieldErrors,
} from "../../lib/contactApi";
import { fetchCountries, type CountryOption } from "../../lib/countryApi";
import {
  launchTimelineIds,
  launchTimelineOptions,
  lenderTypeIds,
  lenderTypeOptions,
  operatingModelIds,
  operatingModelOptions,
} from "./pilotApplicationOptions";
import styles from "./RequestDemo.module.scss";

interface FormState {
  fullName: string;
  workEmail: string;

  companyName: string;
  companyWebsiteUrl: string;

  primaryCountryCode: string;

  lenderTypeId: string;
  operatingModelId: string;

  estimatedMonthlyLoanApplications: string;
  averageSmeLoanSizeRange: string;

  targetLaunchTimelineId: string;
  integrationRequirements: string;

  website: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

type Status = "idle" | "submitting" | "success" | "error";

type CountryStatus = "loading" | "success" | "error";

const INITIAL_STATE: FormState = {
  fullName: "",
  workEmail: "",

  companyName: "",
  companyWebsiteUrl: "",

  primaryCountryCode: "",

  lenderTypeId: "",
  operatingModelId: "",

  estimatedMonthlyLoanApplications: "",
  averageSmeLoanSizeRange: "",

  targetLaunchTimelineId: "",
  integrationRequirements: "",

  website: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELD_MAP: Record<string, keyof FormState> = {
  full_name: "fullName",
  work_email: "workEmail",

  company_name: "companyName",
  company_website_url: "companyWebsiteUrl",

  primary_country_code: "primaryCountryCode",

  lender_type_id: "lenderTypeId",
  operating_model_id: "operatingModelId",

  estimated_monthly_loan_applications: "estimatedMonthlyLoanApplications",

  average_sme_loan_size_range: "averageSmeLoanSizeRange",

  target_launch_timeline_id: "targetLaunchTimelineId",

  integration_requirements: "integrationRequirements",
};

function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};

  const fullName = values.fullName.trim();

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  } else if (fullName.length > 255) {
    errors.fullName = "Full name must be under 255 characters.";
  }

  const workEmail = values.workEmail.trim();

  if (!workEmail) {
    errors.workEmail = "Please enter your work email.";
  } else if (workEmail.length > 255) {
    errors.workEmail = "Work email must be under 255 characters.";
  } else if (!EMAIL_RE.test(workEmail)) {
    errors.workEmail = "Please provide a valid work email address.";
  }

  const companyName = values.companyName.trim();

  if (companyName.length < 2) {
    errors.companyName = "Please enter your company name.";
  } else if (companyName.length > 255) {
    errors.companyName = "Company name must be under 255 characters.";
  }

  const companyWebsiteUrl = values.companyWebsiteUrl.trim();

  if (!companyWebsiteUrl) {
    errors.companyWebsiteUrl = "Please enter your company website URL.";
  } else if (companyWebsiteUrl.length > 2048) {
    errors.companyWebsiteUrl = "Website URL must be under 2,048 characters.";
  } else if (!isValidHttpUrl(companyWebsiteUrl)) {
    errors.companyWebsiteUrl =
      "Enter a complete URL beginning with http:// or https://.";
  }

  if (!/^[A-Z]{2}$/.test(values.primaryCountryCode)) {
    errors.primaryCountryCode = "Please select your primary operating country.";
  }

  if (!lenderTypeIds.has(values.lenderTypeId)) {
    errors.lenderTypeId = "Please select your lender type.";
  }

  if (!operatingModelIds.has(values.operatingModelId)) {
    errors.operatingModelId = "Please select your current operating model.";
  }

  const monthlyApplications = Number(values.estimatedMonthlyLoanApplications);

  if (values.estimatedMonthlyLoanApplications.trim() === "") {
    errors.estimatedMonthlyLoanApplications =
      "Please enter your estimated monthly application volume.";
  } else if (
    !Number.isInteger(monthlyApplications) ||
    monthlyApplications < 0
  ) {
    errors.estimatedMonthlyLoanApplications =
      "Enter a whole number of zero or more.";
  } else if (monthlyApplications > 10_000_000) {
    errors.estimatedMonthlyLoanApplications =
      "Monthly application volume must not exceed 10,000,000.";
  }

  const loanSizeRange = values.averageSmeLoanSizeRange.trim();

  if (loanSizeRange.length < 2) {
    errors.averageSmeLoanSizeRange =
      "Please enter the average SME loan size range.";
  } else if (loanSizeRange.length > 100) {
    errors.averageSmeLoanSizeRange =
      "Loan size range must be under 100 characters.";
  }

  if (!launchTimelineIds.has(values.targetLaunchTimelineId)) {
    errors.targetLaunchTimelineId =
      "Please select your target launch timeline.";
  }

  const requirements = values.integrationRequirements.trim();

  if (requirements.length < 10) {
    errors.integrationRequirements = "Please provide at least 10 characters.";
  } else if (requirements.length > 500) {
    errors.integrationRequirements =
      "Requirements must be under 500 characters.";
  }

  return errors;
}

export default function RequestDemo() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);

  const [errors, setErrors] = useState<FormErrors>({});

  const [status, setStatus] = useState<Status>("idle");

  const [feedback, setFeedback] = useState("");

  const [countries, setCountries] = useState<CountryOption[]>([]);

  const [countryStatus, setCountryStatus] = useState<CountryStatus>("loading");

  const [showTerms, setShowTerms] = useState(false);

  const [termsAgreed, setTermsAgreed] = useState(false);

  const pendingSubmitRef = useRef(false);

  const submitAbortRef = useRef<AbortController | null>(null);

  const countryAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    countryAbortRef.current = controller;

    void fetchCountries(controller.signal)
      .then((countryOptions) => {
        if (controller.signal.aborted) return;

        setCountries(countryOptions);
        setCountryStatus("success");
      })
      .catch(() => {
        if (controller.signal.aborted) return;

        setCountries([]);
        setCountryStatus("error");
      });

    return () => {
      controller.abort();
      submitAbortRef.current?.abort();
    };
  }, []);

  const retryCountries = () => {
    countryAbortRef.current?.abort();

    const controller = new AbortController();
    countryAbortRef.current = controller;

    setCountries([]);
    setCountryStatus("loading");

    void fetchCountries(controller.signal)
      .then((countryOptions) => {
        if (controller.signal.aborted) return;

        setCountries(countryOptions);
        setCountryStatus("success");
      })
      .catch(() => {
        if (controller.signal.aborted) return;

        setCountries([]);
        setCountryStatus("error");
      });
  };

  const clearFieldError = (field: keyof FormState) => {
    setErrors((previousErrors) => {
      if (!previousErrors[field]) {
        return previousErrors;
      }

      const nextErrors = { ...previousErrors };
      delete nextErrors[field];

      return nextErrors;
    });
  };

  const handleChange = (
    field: keyof FormState
  ): ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  > => {
    return (event) => {
      setValues((previousValues) => ({
        ...previousValues,
        [field]: event.target.value,
      }));

      clearFieldError(field);
    };
  };

  const applyServerErrors = (serverErrors: PilotApplicationFieldErrors) => {
    const mappedErrors: FormErrors = {};

    for (const [apiField, messages] of Object.entries(serverErrors)) {
      const localField = FIELD_MAP[apiField];

      if (localField && messages?.length) {
        mappedErrors[localField] = messages[0];
      }
    }

    setErrors(mappedErrors);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "submitting") return;

    if (values.website.trim()) {
      setStatus("success");
      setFeedback("Your pilot application has been submitted successfully.");
      setValues(INITIAL_STATE);
      return;
    }

    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedback("Please correct the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setFeedback("");

    setShowTerms(true);
  };

  const handleTermsAgree = async () => {
    setShowTerms(false);
    setTermsAgreed(true);
    pendingSubmitRef.current = true;

    setStatus("submitting");

    submitAbortRef.current?.abort();

    const controller = new AbortController();
    submitAbortRef.current = controller;

    const result = await submitPilotApplication(
      {
        submission_type: "pilot_access_application",
        form_version: "pilot_access_v1",

        full_name: values.fullName.trim(),
        work_email: values.workEmail.trim(),

        company_name: values.companyName.trim(),
        company_website_url: values.companyWebsiteUrl.trim(),

        primary_country_code: values.primaryCountryCode,

        lender_type_id: values.lenderTypeId,
        operating_model_id: values.operatingModelId,

        estimated_monthly_loan_applications: Number(
          values.estimatedMonthlyLoanApplications
        ),

        average_sme_loan_size_range: values.averageSmeLoanSizeRange.trim(),

        target_launch_timeline_id: values.targetLaunchTimelineId,

        integration_requirements: values.integrationRequirements.trim(),
      },
      controller.signal
    );

    if (controller.signal.aborted) return;

    if (result.ok) {
      setStatus("success");
      setFeedback(result.message);
      setValues(INITIAL_STATE);
      return;
    }

    if (result.kind === "validation") {
      applyServerErrors(result.errors);
    }

    setStatus("error");
    setFeedback(result.message);
  };

  const handleTermsCancel = () => {
    setShowTerms(false);
  };

  const isSubmitting = status === "submitting";

  return (
    <section id="request-demo" className={styles.requestDemo}>
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <Reveal>
          <div className={styles.formBadge}>Invitation-Only Pilot</div>

          <h2 className={styles.heading}>Apply for WemaWare Pilot Access</h2>

          <p className={styles.subtitle}>
            Applications are currently open to the first 25 eligible early
            customers.
          </p>
        </Reveal>

        <Reveal
          as="form"
          className={styles.form}
          delay={200}
          onSubmit={handleSubmit}
          noValidate
        >
          {status !== "idle" && status !== "submitting" && feedback && (
            <div
              className={`${styles.statusBanner} ${
                status === "success" ? styles.success : styles.error
              }`}
              role="status"
              aria-live="polite"
            >
              {feedback}
            </div>
          )}

          <div className={styles.formGroup}>
            <label htmlFor="pilot-full-name">
              Full Name
              <span aria-hidden="true">*</span>
            </label>

            <input
              id="pilot-full-name"
              name="full_name"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={values.fullName}
              onChange={handleChange("fullName")}
              aria-invalid={!!errors.fullName}
              aria-describedby={
                errors.fullName ? "pilot-full-name-error" : undefined
              }
              disabled={isSubmitting}
              required
            />

            {errors.fullName && (
              <span id="pilot-full-name-error" className={styles.fieldError}>
                {errors.fullName}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-work-email">
              Work Email
              <span aria-hidden="true">*</span>
            </label>

            <input
              id="pilot-work-email"
              name="work_email"
              type="email"
              autoComplete="email"
              placeholder="jane@company.com"
              value={values.workEmail}
              onChange={handleChange("workEmail")}
              aria-invalid={!!errors.workEmail}
              aria-describedby={
                errors.workEmail ? "pilot-work-email-error" : undefined
              }
              disabled={isSubmitting}
              required
            />

            {errors.workEmail && (
              <span id="pilot-work-email-error" className={styles.fieldError}>
                {errors.workEmail}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-company-name">
              Company Name
              <span aria-hidden="true">*</span>
            </label>

            <input
              id="pilot-company-name"
              name="company_name"
              type="text"
              autoComplete="organization"
              placeholder="Example Credit Ltd"
              value={values.companyName}
              onChange={handleChange("companyName")}
              aria-invalid={!!errors.companyName}
              aria-describedby={
                errors.companyName ? "pilot-company-name-error" : undefined
              }
              disabled={isSubmitting}
              required
            />

            {errors.companyName && (
              <span id="pilot-company-name-error" className={styles.fieldError}>
                {errors.companyName}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-company-url">
              Company Website URL
              <span aria-hidden="true">*</span>
            </label>

            <input
              id="pilot-company-url"
              name="company_website_url"
              type="url"
              autoComplete="url"
              placeholder="https://company.com"
              value={values.companyWebsiteUrl}
              onChange={handleChange("companyWebsiteUrl")}
              aria-invalid={!!errors.companyWebsiteUrl}
              aria-describedby={
                errors.companyWebsiteUrl ? "pilot-company-url-error" : undefined
              }
              disabled={isSubmitting}
              required
            />

            {errors.companyWebsiteUrl && (
              <span id="pilot-company-url-error" className={styles.fieldError}>
                {errors.companyWebsiteUrl}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-country">
              Primary Operating Country / Market
              <span aria-hidden="true">*</span>
            </label>

            <select
              id="pilot-country"
              name="primary_country_code"
              value={values.primaryCountryCode}
              onChange={handleChange("primaryCountryCode")}
              aria-invalid={!!errors.primaryCountryCode}
              aria-describedby={
                errors.primaryCountryCode ? "pilot-country-error" : undefined
              }
              disabled={
                isSubmitting ||
                countryStatus === "loading" ||
                countryStatus === "error"
              }
              required
            >
              <option value="">
                {countryStatus === "loading"
                  ? "Loading countries…"
                  : countryStatus === "error"
                  ? "Countries unavailable"
                  : "Select a country"}
              </option>

              {countries.map((country) => (
                <option key={country.id} value={country.id}>
                  {country.label}
                </option>
              ))}
            </select>

            {countryStatus === "error" && (
              <div className={styles.countryError}>
                <span>Country list could not be loaded.</span>

                <button
                  type="button"
                  onClick={retryCountries}
                  disabled={isSubmitting}
                >
                  Retry
                </button>
              </div>
            )}

            {errors.primaryCountryCode && (
              <span id="pilot-country-error" className={styles.fieldError}>
                {errors.primaryCountryCode}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-lender-type">
              Lender Type
              <span aria-hidden="true">*</span>
            </label>

            <select
              id="pilot-lender-type"
              name="lender_type_id"
              value={values.lenderTypeId}
              onChange={handleChange("lenderTypeId")}
              aria-invalid={!!errors.lenderTypeId}
              aria-describedby={
                errors.lenderTypeId ? "pilot-lender-type-error" : undefined
              }
              disabled={isSubmitting}
              required
            >
              <option value="">Select lender type</option>

              {lenderTypeOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>

            {errors.lenderTypeId && (
              <span id="pilot-lender-type-error" className={styles.fieldError}>
                {errors.lenderTypeId}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-operating-model">
              Current Operating Model
              <span aria-hidden="true">*</span>
            </label>

            <select
              id="pilot-operating-model"
              name="operating_model_id"
              value={values.operatingModelId}
              onChange={handleChange("operatingModelId")}
              aria-invalid={!!errors.operatingModelId}
              aria-describedby={
                errors.operatingModelId
                  ? "pilot-operating-model-error"
                  : undefined
              }
              disabled={isSubmitting}
              required
            >
              <option value="">Select operating model</option>

              {operatingModelOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>

            {errors.operatingModelId && (
              <span
                id="pilot-operating-model-error"
                className={styles.fieldError}
              >
                {errors.operatingModelId}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-volume">
              Estimated Monthly Loan Applications
              <span aria-hidden="true">*</span>
            </label>

            <input
              id="pilot-volume"
              name="estimated_monthly_loan_applications"
              type="number"
              inputMode="numeric"
              min="0"
              max="10000000"
              step="1"
              placeholder="450"
              value={values.estimatedMonthlyLoanApplications}
              onChange={handleChange("estimatedMonthlyLoanApplications")}
              aria-invalid={!!errors.estimatedMonthlyLoanApplications}
              aria-describedby={
                errors.estimatedMonthlyLoanApplications
                  ? "pilot-volume-error"
                  : undefined
              }
              disabled={isSubmitting}
              required
            />

            {errors.estimatedMonthlyLoanApplications && (
              <span id="pilot-volume-error" className={styles.fieldError}>
                {errors.estimatedMonthlyLoanApplications}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-loan-size">
              Average SME Loan Size Range
              <span aria-hidden="true">*</span>
            </label>

            <input
              id="pilot-loan-size"
              name="average_sme_loan_size_range"
              type="text"
              placeholder="USD 10,000–50,000"
              value={values.averageSmeLoanSizeRange}
              onChange={handleChange("averageSmeLoanSizeRange")}
              aria-invalid={!!errors.averageSmeLoanSizeRange}
              aria-describedby={
                errors.averageSmeLoanSizeRange
                  ? "pilot-loan-size-error"
                  : "pilot-loan-size-hint"
              }
              disabled={isSubmitting}
              required
            />

            <span id="pilot-loan-size-hint" className={styles.fieldHint}>
              Include the currency and estimated range.
            </span>

            {errors.averageSmeLoanSizeRange && (
              <span id="pilot-loan-size-error" className={styles.fieldError}>
                {errors.averageSmeLoanSizeRange}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="pilot-timeline">
              Target Launch / Deployment Timeline
              <span aria-hidden="true">*</span>
            </label>

            <select
              id="pilot-timeline"
              name="target_launch_timeline_id"
              value={values.targetLaunchTimelineId}
              onChange={handleChange("targetLaunchTimelineId")}
              aria-invalid={!!errors.targetLaunchTimelineId}
              aria-describedby={
                errors.targetLaunchTimelineId
                  ? "pilot-timeline-error"
                  : undefined
              }
              disabled={isSubmitting}
              required
            >
              <option value="">Select target timeline</option>

              {launchTimelineOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>

            {errors.targetLaunchTimelineId && (
              <span id="pilot-timeline-error" className={styles.fieldError}>
                {errors.targetLaunchTimelineId}
              </span>
            )}
          </div>

          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label htmlFor="pilot-requirements">
              Key Integration / Deployment Requirements
              <span aria-hidden="true">*</span>
            </label>

            <input
              id="pilot-requirements"
              name="integration_requirements"
              type="text"
              placeholder="Example: Credit bureau, payment, identity, and accounting integrations"
              maxLength={500}
              value={values.integrationRequirements}
              onChange={handleChange("integrationRequirements")}
              aria-invalid={!!errors.integrationRequirements}
              aria-describedby={
                errors.integrationRequirements
                  ? "pilot-requirements-error"
                  : "pilot-requirements-hint"
              }
              disabled={isSubmitting}
              required
            />

            <span id="pilot-requirements-hint" className={styles.fieldHint}>
              Briefly describe your key integration or deployment requirements.
            </span>

            {errors.integrationRequirements && (
              <span id="pilot-requirements-error" className={styles.fieldError}>
                {errors.integrationRequirements}
              </span>
            )}
          </div>
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="pilot-website">Personal Website</label>

            <input
              id="pilot-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={handleChange("website")}
            />
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting || countryStatus !== "success"}
          >
            {isSubmitting ? "Submitting…" : "Apply for Pilot Review"}

            {!isSubmitting && (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}
          </button>
        </Reveal>
      </div>

      <TermsModal
        isOpen={showTerms}
        onAgree={handleTermsAgree}
        onCancel={handleTermsCancel}
      />
    </section>
  );
}
