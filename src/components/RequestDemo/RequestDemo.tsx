import { motion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { fadeInUp } from "../../hooks/useRevealAnimation";
import {
  submitContact,
  type ContactFieldErrors,
} from "../../lib/contactApi";
import styles from "./RequestDemo.module.scss";

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  message: "",
  website: "",
};

type Status = "idle" | "submitting" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Maps the API field names back onto the local form field names.
const FIELD_MAP: Record<string, keyof FormState> = {
  name: "name",
  email: "email",
  company_name: "company",
  phone: "phone",
  message: "message",
};

function validate(values: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};

  const name = values.name.trim();
  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > 255) errors.name = "Name must be under 255 characters.";

  const email = values.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > 255) errors.email = "Email must be under 255 characters.";
  else if (!EMAIL_RE.test(email))
    errors.email = "Please provide a valid email address.";

  if (values.phone.trim().length > 30)
    errors.phone = "Phone must be under 30 characters.";

  if (values.company.trim().length > 255)
    errors.company = "Company name must be under 255 characters.";

  const message = values.message.trim();
  if (message.length < 10)
    errors.message = "Your message must be at least 10 characters.";
  else if (message.length > 5000)
    errors.message = "Your message must be under 5000 characters.";

  return errors;
}

export default function RequestDemo() {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const handleChange = (
    field: keyof FormState
  ): React.ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement> => {
    return (event) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };
  };

  const applyServerErrors = (serverErrors: ContactFieldErrors) => {
    const mapped: Partial<Record<keyof FormState, string>> = {};
    for (const [apiField, messages] of Object.entries(serverErrors)) {
      const localField = FIELD_MAP[apiField];
      if (localField && messages?.length) mapped[localField] = messages[0];
    }
    setErrors(mapped);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    // Honeypot: silently succeed so bots get no signal.
    if (values.website.trim()) {
      setStatus("success");
      setFeedback("Your message has been sent successfully.");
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
    setStatus("submitting");
    setFeedback("");

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const result = await submitContact(
      {
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        phone: values.phone,
        company_name: values.company,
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

  const isSubmitting = status === "submitting";

  return (
    <section id="request-demo" className={styles.requestDemo}>
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className={styles.heading}>Request a Demo</h2>
          <p className={styles.subtitle}>
            See how WemaWare can transform your lending operations. Fill out the
            form below and our team will be in touch.
          </p>
        </motion.div>

        <motion.form
          className={styles.form}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          custom={0.2}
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
            <label htmlFor="demo-name">Full Name</label>
            <input
              type="text"
              id="demo-name"
              name="name"
              placeholder="John Doe"
              value={values.name}
              onChange={handleChange("name")}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "demo-name-error" : undefined}
              disabled={isSubmitting}
              required
            />
            {errors.name && (
              <span id="demo-name-error" className={styles.fieldError}>
                {errors.name}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="demo-email">Work Email</label>
            <input
              type="email"
              id="demo-email"
              name="email"
              placeholder="john@company.com"
              value={values.email}
              onChange={handleChange("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "demo-email-error" : undefined}
              disabled={isSubmitting}
              required
            />
            {errors.email && (
              <span id="demo-email-error" className={styles.fieldError}>
                {errors.email}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="demo-company">Company Name</label>
            <input
              type="text"
              id="demo-company"
              name="company"
              placeholder="Acme Inc."
              value={values.company}
              onChange={handleChange("company")}
              aria-invalid={!!errors.company}
              aria-describedby={
                errors.company ? "demo-company-error" : undefined
              }
              disabled={isSubmitting}
            />
            {errors.company && (
              <span id="demo-company-error" className={styles.fieldError}>
                {errors.company}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="demo-phone">Phone Number</label>
            <input
              type="tel"
              id="demo-phone"
              name="phone"
              placeholder="+1 (555) 000-0000"
              value={values.phone}
              onChange={handleChange("phone")}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "demo-phone-error" : undefined}
              disabled={isSubmitting}
            />
            {errors.phone && (
              <span id="demo-phone-error" className={styles.fieldError}>
                {errors.phone}
              </span>
            )}
          </div>

          <div className={`${styles.formGroup} ${styles.fullWidth}`}>
            <label htmlFor="demo-message">Message</label>
            <textarea
              id="demo-message"
              name="message"
              placeholder="Tell us about your lending needs..."
              value={values.message}
              onChange={handleChange("message")}
              aria-invalid={!!errors.message}
              aria-describedby={
                errors.message ? "demo-message-error" : undefined
              }
              disabled={isSubmitting}
              required
            />
            {errors.message && (
              <span id="demo-message-error" className={styles.fieldError}>
                {errors.message}
              </span>
            )}
          </div>

          {/* Honeypot: hidden from real users, bots tend to fill it. */}
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="demo-website">Website</label>
            <input
              type="text"
              id="demo-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={handleChange("website")}
            />
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending…" : "Send Request"}
            {!isSubmitting && (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
