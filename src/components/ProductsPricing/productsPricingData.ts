export const tierOrder = [
  "Basic",
  "Starter",
  "Growth",
  "Scale",
  "Enterprise",
] as const;

export type TierName = (typeof tierOrder)[number];

export interface Plan {
  name: TierName;
  price: string;
  trial: string;
  borrowerLimit: string;
  portfolioLimit: string;
  support: string;
  highlighted?: boolean;
}

export interface Feature {
  name: string;
  availableFrom: TierName;
}

export interface FeatureGroup {
  title: string;
  features: Feature[];
}

export const plans: Plan[] = [
  {
    name: "Basic",
    price: "$0/mo",
    trial: "1-month free trial",
    borrowerLimit: "Max 100 borrowers",
    portfolioLimit: "Max $250K portfolio",
    support: "Standard email and chat support",
  },
  {
    name: "Starter",
    price: "$79/mo",
    trial: "1-month free trial",
    borrowerLimit: "Max 250 borrowers",
    portfolioLimit: "Max $1M portfolio",
    support: "Priority email and chat support",
  },
  {
    name: "Growth",
    price: "$449/mo",
    trial: "1-month free trial",
    borrowerLimit: "Max 500 borrowers",
    portfolioLimit: "Max $2M portfolio",
    support: "Priority email and chat support",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$749/mo",
    trial: "1-month free trial",
    borrowerLimit: "Max 2,000 borrowers",
    portfolioLimit: "Max $20M portfolio",
    support: "Priority email and chat support",
  },
  {
    name: "Enterprise",
    price: "Custom",
    trial: "1-month free trial",
    borrowerLimit: "Unlimited borrowers",
    portfolioLimit: "Unlimited portfolio",
    support: "Priority email and chat support",
  },
];

export const featureGroups: FeatureGroup[] = [
  {
    title: "Core Lending Operations",
    features: [
      {
        name: "Borrower onboarding",
        availableFrom: "Basic",
      },
      {
        name: "Application intake",
        availableFrom: "Basic",
      },
      {
        name: "Customizable borrower forms",
        availableFrom: "Basic",
      },
      {
        name: "Basic dashboards",
        availableFrom: "Basic",
      },
      {
        name: "Core workflow administration",
        availableFrom: "Basic",
      },
      {
        name: "Basic portfolio management",
        availableFrom: "Basic",
      },
      {
        name: "Staff application editing",
        availableFrom: "Basic",
      },
      {
        name: "Get started modules",
        availableFrom: "Basic",
      },
      {
        name: "Loan product creation and configuration",
        availableFrom: "Basic",
      },
      {
        name: "Document approval and rejection",
        availableFrom: "Basic",
      },
      {
        name: "Basic reports module",
        availableFrom: "Basic",
      },
      {
        name: "Product FAQ",
        availableFrom: "Basic",
      },
    ],
  },
  {
    title: "Workflow and Reporting",
    features: [
      {
        name: "Document validator with PDF forensic verification",
        availableFrom: "Starter",
      },
      {
        name: "Full portfolio reporting",
        availableFrom: "Starter",
      },
      {
        name: "Bulk communication and borrower contact module",
        availableFrom: "Starter",
      },
      {
        name: "Pipeline management",
        availableFrom: "Starter",
      },
      {
        name: "Configurable workflow steps",
        availableFrom: "Starter",
      },
      {
        name: "Borrower KPI reporting",
        availableFrom: "Starter",
      },
    ],
  },
  {
    title: "Analysis and Credit Controls",
    features: [
      {
        name: "CRB integration",
        availableFrom: "Growth",
      },
      {
        name: "Grid export for reporting",
        availableFrom: "Growth",
      },
      {
        name: "Bank Statement Analyzer with OCR support for scanned PDFs",
        availableFrom: "Growth",
      },
      {
        name: "Authority matrix with permissions by loan amount",
        availableFrom: "Growth",
      },
      {
        name: "Repayment tracking",
        availableFrom: "Growth",
      },
      {
        name: "Borrower loan history and facility overview",
        availableFrom: "Growth",
      },
      {
        name: "Product configuration controls",
        availableFrom: "Growth",
      },
      {
        name: "Day-count basis and grace-period accrual controls",
        availableFrom: "Growth",
      },
      {
        name: "Holiday and weekend scheduling",
        availableFrom: "Growth",
      },
      {
        name: "Ratio engine",
        availableFrom: "Growth",
      },
      {
        name: "Audit logs",
        availableFrom: "Growth",
      },
    ],
  },
  {
    title: "Servicing and Automation",
    features: [
      {
        name: "Configurable credit scoring engine",
        availableFrom: "Scale",
      },
      {
        name: "Disbursement and repayment scheduling",
        availableFrom: "Scale",
      },
      {
        name: "Manual loan adjustments",
        availableFrom: "Scale",
      },
      {
        name: "Interest, penalty, and schedule edits",
        availableFrom: "Scale",
      },
      {
        name: "Multiple disbursements per loan",
        availableFrom: "Scale",
      },
      {
        name: "Reminders and notifications for dues",
        availableFrom: "Scale",
      },
      {
        name: "Daily reconciliation workspace",
        availableFrom: "Scale",
      },
      {
        name: "Payment integration — future release",
        availableFrom: "Scale",
      },
      {
        name: "Selected servicing and integrations as released",
        availableFrom: "Scale",
      },
    ],
  },
  {
    title: "Enterprise Capabilities",
    features: [
      {
        name: "Bespoke integrations",
        availableFrom: "Enterprise",
      },
      {
        name: "Multi-currency support",
        availableFrom: "Enterprise",
      },
      {
        name: "Special compliance and reporting packages",
        availableFrom: "Enterprise",
      },
      {
        name: "Dedicated account manager",
        availableFrom: "Enterprise",
      },
    ],
  },
];
