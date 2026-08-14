export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQGroup {
  category: string;
  items: FAQItem[];
}

export const faqGroups: FAQGroup[] = [
  {
    category: "Getting to know WemaWare",
    items: [
      {
        question: "What is WemaWare?",
        answer:
          "WemaWare is a lending operations platform designed to help lenders structure borrower intake, configure products, review documents, analyze bank statements, and manage loans with stronger operational discipline.",
      },
      {
        question: "Who is WemaWare built for?",
        answer:
          "WemaWare serves lenders who need a configurable back-office for credit operations, including teams that want to standardize borrower onboarding, loan setup, collateral capture, document checks, and statement-based analysis.",
      },
      {
        question: "What problem does WemaWare solve?",
        answer:
          "WemaWare reduces the operational friction of running lending workflows manually by bringing borrower forms, workflow configuration, product setup, loan management, collateral records, document validation, and statement analysis into one working environment.",
      },
      {
        question: "Is WemaWare a lender?",
        answer:
          "No. WemaWare is a software platform that powers lending operations—we do not provide loans or act as a lender.",
      },
    ],
  },
  {
    category: "Product capabilities available today",
    items: [
      {
        question: "What can we configure in borrower onboarding today?",
        answer:
          "Live features include customizable borrower onboarding and application forms, the ability to add or remove fields, configurable pre-qualification forms, configurable eligibility criteria, and staff-editable borrower profile data when extra information needs to be added after submission.",
      },
      {
        question: "How flexible are WemaWare workflows?",
        answer:
          "WemaWare already supports loan application workflow customization, including the ability for tenants to define or reorder processing steps to match their credit operations.",
      },
      {
        question: "How does WemaWare support collateral-heavy lending?",
        answer:
          "Live collateral management features allow staff to enrich applications after client submission with collateral descriptions, ownership details, attachments, status tracking, and optional asset-level details such as serial numbers, photos, mileage, or engine numbers where relevant.",
      },
      {
        question: "What product setup can we do today?",
        answer:
          "Teams can create loan products dynamically, configure fees, work with rate calculations, define payment scheduling options, and apply late-payment penalty fees as part of the live product creator capability.",
      },
      {
        question: "What loan structures does WemaWare support today?",
        answer:
          "The live loan management capability supports multiple interest methods including flat rate, reducing balance variants, interest-only structures, and compound-interest options, along with configurable duration, repayment cycles, repayment counts, advanced dates, fees, guarantor assignment, and loan calculators.",
      },
    ],
  },
  {
    category: "Risk review, analysis, and operations",
    items: [
      {
        question: "How does WemaWare strengthen document review?",
        answer:
          "The live document validator includes PDF-oriented verification and fraud-detection checks such as metadata review, integrity checks, embedded-content scans, digital-signature validation, and structure validation.",
      },
      {
        question: "Can WemaWare analyze borrower bank statements?",
        answer:
          "Yes. Bank statement analysis is a live capability. Teams can upload statements, configure account and bank details, work across multiple accounts, extract statement data into spreadsheet-friendly outputs, and review monthly breakdowns, balances, transactions, party-level credits and debits, fraud indicators, and WemaWare-specific calculations.",
      },
      {
        question:
          "What are WemaWare-specific lending analytics in the statement analyzer?",
        answer:
          "Live support for Bank Credits Volatility using coefficient of variation, Viable Loan Installment analysis, the Viable Loan Installment affordability ratio, concentration ratios and supporting trend charts and graphs.",
      },
      {
        question: "Does WemaWare support borrower performance reporting?",
        answer:
          "Yes. Borrower KPI Reporting is already live for lenders that require borrowers to submit periodic operational or business-performance information.",
      },
      {
        question: "How can WemaWare help us communicate with borrowers?",
        answer:
          "The Contact Borrower module is live and supports bulk email communication, as well as bulk SMS as a paid service.",
      },
    ],
  },
  {
    category: "Implementation, scale, and roadmap",
    items: [
      {
        question:
          "Can we tailor WemaWare to our operating model without rebuilding the product?",
        answer:
          "Yes. The strongest live advantages are configurability in forms, eligibility logic, workflow order, product setup, collateral data capture, and statement-analysis configuration. That allows lenders to align the system to their operating model without pretending every workflow is identical.",
      },
      {
        question:
          "Does WemaWare already include audit trails and approval authorities?",
        answer:
          "Approval authority controls (permissions based on loan ranges) are arriving in our next operational update. Comprehensive platform-wide audit logs, able to track every user action with exact timestamps, will follow in the subsequent release.",
      },
      {
        question: "Are export tools and operational reporting already live?",
        answer:
          "Borrower KPI reporting and bank statement outputs are live today. We are adding broader Core Operational Reports and data export tools in an upcoming update.",
      },
      {
        question:
          "Does WemaWare already support multi-branch management, automated scoring, and advanced servicing?",
        answer:
          "Not yet. We are delivering branch and portfolio management, automated credit scoring, and post-disbursement restructuring as part of our upcoming portfolio expansion releases.",
      },
      {
        question:
          "Are payment-system integrations, accounting integrations, and multi-currency available now?",
        answer:
          "No. These are future capabilities, not current product claims.",
      },
      {
        question: "How does WemaWare support daily loan reconciliation?",
        answer:
          "Our upcoming release introduces a daily reconciliation workspace for finance teams. It automatically calculates daily interest due, interest paid, and remaining balances across all supported interest models. Direct, automated bank-statement matching is planned for our future enterprise integration phase.",
      },
      {
        question: "How should buyers evaluate WemaWare today?",
        answer:
          "Today, WemaWare powers end-to-end borrower onboarding, flexible loan setup, collateral tracking, document verification, bank statement analytics, borrower KPI reporting, and bulk communication. Core reconciliation tools arrive in our next update, followed by complete audit logs, custom credit scoring, and enterprise integrations.",
      },
    ],
  },
];

export const faqItems: FAQItem[] = faqGroups.flatMap((group) => group.items);
