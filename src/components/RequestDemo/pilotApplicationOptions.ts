export interface SelectOption<T extends string = string> {
  id: T;
  label: string;
}

export const lenderTypeOptions = [
  {
    id: "neobank_digital_bank",
    label: "Neobank / Digital Bank",
  },
  {
    id: "fintech_lender",
    label: "Fintech Lender",
  },
  {
    id: "non_deposit_credit_provider",
    label: "Non-Deposit Taking Credit Provider",
  },
  {
    id: "microfinance_institution",
    label: "Microfinance Institution (MFI)",
  },
  {
    id: "trade_finance_supply_chain_lender",
    label: "Trade Finance / Supply Chain Lender",
  },
] as const;

export type LenderTypeId = (typeof lenderTypeOptions)[number]["id"];

export const operatingModelOptions = [
  {
    id: "fully_manual",
    label: "Fully Manual",
  },
  {
    id: "semi_digital",
    label: "Semi-Digital",
  },
  {
    id: "spreadsheets",
    label: "Spreadsheets",
  },
  {
    id: "existing_los_or_core_system",
    label: "Existing LOS / Core System",
  },
] as const;

export type OperatingModelId = (typeof operatingModelOptions)[number]["id"];

export const launchTimelineOptions = [
  {
    id: "within_30_days",
    label: "Within 30 days",
  },
  {
    id: "one_to_three_months",
    label: "1–3 months",
  },
  {
    id: "three_to_six_months",
    label: "3–6 months",
  },
  {
    id: "six_to_twelve_months",
    label: "6–12 months",
  },
  {
    id: "exploring",
    label: "Exploring / No fixed timeline",
  },
] as const;

export type LaunchTimelineId = (typeof launchTimelineOptions)[number]["id"];

export const lenderTypeIds = new Set<string>(
  lenderTypeOptions.map((option) => option.id)
);

export const operatingModelIds = new Set<string>(
  operatingModelOptions.map((option) => option.id)
);

export const launchTimelineIds = new Set<string>(
  launchTimelineOptions.map((option) => option.id)
);
