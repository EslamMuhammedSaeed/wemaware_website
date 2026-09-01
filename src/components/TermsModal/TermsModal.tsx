import { useEffect, useRef, useState } from "react";
import styles from "./TermsModal.module.scss";

interface TermsModalProps {
  isOpen: boolean;
  onAgree: () => void;
  onCancel: () => void;
}

export default function TermsModal({
  isOpen,
  onAgree,
  onCancel,
}: TermsModalProps) {
  const [agreed, setAgreed] = useState(false);
  const [scrolledToEnd, setScrolledToEnd] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
      setScrolledToEnd(false);
      setAgreed(false);
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onCancel();
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onCancel]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = content;
      const reachedBottom = scrollTop + clientHeight >= scrollHeight - 10;
      setScrolledToEnd(reachedBottom);
    };

    content.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    return () => {
      content.removeEventListener("scroll", handleScroll);
    };
  }, [isOpen]);

  const handleAgree = () => {
    onAgree();
  };

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-label="Pilot Program Terms">
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>Software Pilot Program Terms</h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onCancel}
            aria-label="Close"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div ref={contentRef} className={styles.content}>
          <p className={styles.intro}>
            By checking the acceptance box below, the person accepting these
            Terms confirms that they are authorized to bind the participating
            lender and agrees to these Terms on the date of electronic
            acceptance (the "Effective Date"). The participating lender is
            referred to as "Lender" and WemaWare, Inc. is referred to as
            "Company".
          </p>

          <h3>1. Purpose, Term, Fees and Commercial Option</h3>

          <h4>1.1 Evaluation Objective</h4>
          <p>
            Company has developed a proprietary software-as-a-service loan
            management platform (the "Software"). Lender desires to participate
            in a limited-duration pilot evaluation program to test the
            Software's borrower onboarding, document analysis, bank statement
            analysis, and workflow automation capabilities and to assist Company
            in assessing functionality, workflow performance, and user
            experience.
          </p>

          <h4>1.2 Pilot Term</h4>
          <p>
            The evaluation period shall commence on the Effective Date and
            automatically expire thirty (30) days thereafter ("Pilot Term"),
            unless extended by mutual written agreement or terminated earlier
            pursuant to Section 7. Company's standard pricing already includes a
            one-month free trial; any pilot period granted beyond that 30-day
            window is a discretionary extension and does not create a right to
            continued free use.
          </p>

          <h4>1.3 No Cost and Fees</h4>
          <p>
            The Pilot Program is provided to Lender free of charge ($0) during
            the Pilot Term. Neither party shall owe any monetary compensation,
            license fees, or royalties to the other for access to or evaluation
            of the Software under this Agreement.
          </p>

          <h4>1.4 Commercial License Option and Preferred Pricing</h4>
          <p>
            Upon expiration or successful completion of the Pilot Term, Lender
            shall have the option to transition to a commercial license. If
            Lender elects to subscribe within thirty (30) days following
            expiration of the Pilot Term, Company shall grant Lender a ten
            percent (10%) discount off Company's then-current published list
            prices. Any commercial access shall be governed exclusively by a
            separate commercial license agreement.
          </p>

          <h3>2. License Grant, User Limits and Restrictions</h3>

          <h4>2.1 Limited Evaluation License</h4>
          <p>
            Company grants Lender a limited, non-exclusive, non-transferable,
            non-sublicensable, revocable license to access and use the Software
            solely for internal evaluation, functional workflow testing, and
            operational validation during the Pilot Term.
          </p>

          <h4>2.2 Authorized Users</h4>
          <p>
            Access is limited to a maximum of five (5) named individual users,
            drawn from Lender's underwriting, operations, credit, and management
            teams, who are current, direct employees of Lender ("Authorized
            Users"). Lender shall ensure all Authorized Users comply with the
            obligations, restrictions, and confidentiality duties in this
            Agreement, and Lender remains fully responsible for their acts and
            omissions.
          </p>

          <h4>2.3 Restrictions</h4>
          <p>
            Lender shall not, and shall ensure Authorized Users do not: (a)
            reverse engineer, decompile, disassemble, or attempt to derive the
            source code or underlying architecture of the Software; (b) rent,
            lease, sublicense, resell, or distribute access to the Software
            beyond the designated Authorized Users; or (c) use the Software to
            make automated adverse-action, underwriting, or credit decisions
            without Lender's own human review and governance controls.
          </p>

          <h3>3. Feedback and Intellectual Property</h3>

          <h4>3.1 Feedback Obligation</h4>
          <p>
            Lender agrees to provide periodic feedback, operational reports,
            performance evaluations, and feature requests ("Feedback") to
            Company during the Pilot Term, including through the weekly review
            calls contemplated for this pilot.
          </p>

          <h4>3.2 IP Ownership</h4>
          <p>
            Company retains all right, title, and interest in and to the
            Software, any updates, and all Feedback. Lender hereby assigns to
            Company all right, title, and interest in and to any Feedback
            provided, and Company will not publicly identify Lender as the
            source of any Feedback without Lender's consent.
          </p>

          <h3>4. Data Protection, Data Handling and Regulatory Compliance</h3>

          <h4>4.1 Lender Data Ownership</h4>
          <p>
            Lender retains ownership of all data, records, or files uploaded to
            the Software ("Lender Data"), including borrower files, business
            customer files, and guarantor details.
          </p>

          <h4>4.2 Production-Limited Data Use</h4>
          <p>
            This Agreement authorizes limited use of live borrower data (a
            "Production-Limited Pilot"), provided that: (a) Lender retains human
            review and approval over all lending decisions; (b) the Software is
            not used as the sole basis for underwriting, adverse-action, or
            regulatory compliance determinations; (c) no production payment
            processing, automated collections, or direct bank integrations are
            enabled; and (d) no special or sensitive categories of personal data
            are uploaded unless separately authorized in writing.
          </p>

          <h4>4.3 Personal Data</h4>
          <p>
            To the extent Company processes personal data on Lender's behalf,
            the parties will execute a Data Processing Addendum consistent with
            applicable data protection law before any live borrower data is
            uploaded.
          </p>

          <h4>4.4 Regulatory Compliance Responsibilities</h4>
          <p>
            Lender acknowledges it operates under its own local and national
            legal, statutory, and regulatory regimes, including banking,
            consumer credit, lending, fair credit reporting, anti-money
            laundering, and data privacy regulations, and is solely responsible
            for ensuring its operations comply with all applicable laws. Company
            makes no representation that the Software satisfies any specific
            regulatory requirement applicable to Lender's business.
          </p>

          <h3>5. Confidentiality</h3>

          <h4>5.1 Confidential Information</h4>
          <p>
            Each party agrees to maintain the confidentiality of all non-public
            information disclosed by the other party. The Software's design,
            features, user interface, workflow architecture, documentation,
            performance benchmarks, and security mechanisms are deemed
            Confidential Information of Company. Lender Data and customer
            information are deemed Confidential Information of Lender.
          </p>

          <h3>
            6. Disclaimer of Warranties and Limitation of Liability
          </h3>

          <h4>6.1 AS-IS Evaluation</h4>
          <p>
            THE SOFTWARE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS
            FOR PILOT EVALUATION PURPOSES ONLY. COMPANY EXPRESSLY DISCLAIMS ALL
            WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF
            MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
            NON-INFRINGEMENT.
          </p>

          <h4>6.2 Waiver of Consequential Damages</h4>
          <p>
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, NEITHER PARTY SHALL BE
            LIABLE FOR INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, OR
            PUNITIVE DAMAGES, NOR FOR LOSS OF REVENUE, PROFIT, OR BUSINESS
            INTERRUPTION ARISING FROM THIS AGREEMENT.
          </p>

          <h4>6.3 Liability Cap and Specific Exclusions</h4>
          <p>
            Each party's total aggregate liability arising out of this Agreement
            shall not exceed $5,000 USD, reflecting the fact that live borrower
            data is in scope, unlike a pure sandbox pilot. This cap does not
            apply to: (i) a party's breach of its confidentiality obligations
            under Section 5; or (ii) unauthorized disclosure, misuse, or breach
            of Lender Data or Company's proprietary information.
          </p>

          <h3>7. Term and Termination</h3>

          <h4>7.1 Termination at Will</h4>
          <p>
            Either party may terminate this Agreement at any time, with or
            without cause, upon three (3) days' written notice.
          </p>

          <h4>7.2 Effect of Termination</h4>
          <p>
            Upon expiration or termination, Lender's and its Authorized Users'
            right to access the Software shall immediately cease unless the
            parties execute a separate commercial license agreement pursuant to
            Section 1.4. Company shall make Lender Data available for export for
            fourteen (14) days following termination, after which Company may
            permanently delete or scrub Lender Data from the pilot environment,
            subject to applicable legal retention requirements.
          </p>

          <h3>
            8. Governing Law, International Dispute Resolution and Compliance
          </h3>

          <h4>8.1 Sanctions and Export Control Compliance</h4>
          <p>
            Lender represents that neither it nor any of its Authorized Users,
            parent entities, or affiliates are located in, under the control of,
            or a national or resident of any country or territory subject to
            comprehensive trade sanctions or export controls, nor listed on any
            restricted party list.
          </p>

          <h4>8.2 Governing Law</h4>
          <p>
            This Agreement shall be governed by the laws of Delaware, USA,
            without regard to conflict-of-law principles.
          </p>

          <h4>8.3 Dispute Resolution</h4>
          <p>
            Any dispute shall be finally settled by binding arbitration under the
            ICC Rules of Arbitration by one arbitrator. The seat of arbitration
            shall be London and the language of the proceeding shall be English.
          </p>

          <h4>8.4 Governing Language</h4>
          <p>
            This Agreement is made available in English, which shall be the
            controlling language for all interpretations, disputes, and
            enforcement actions.
          </p>
        </div>

        <div className={styles.footer}>
          <label
            className={`${styles.checkboxLabel} ${
              !scrolledToEnd ? styles.disabled : ""
            }`}
          >
            <input
              type="checkbox"
              checked={agreed}
              disabled={!scrolledToEnd}
              onChange={(e) => {
                setAgreed(e.target.checked);
              }}
              className={styles.checkbox}
            />
            <span>I have read and agree to the Pilot Program Terms</span>
          </label>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={onCancel}
            >
              Cancel
            </button>

            <button
              type="button"
              className={styles.agreeButton}
              disabled={!agreed}
              onClick={handleAgree}
            >
              Agree &amp; Submit
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
