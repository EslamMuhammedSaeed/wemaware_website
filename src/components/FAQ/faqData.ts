export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "How long does a typical WemaWare deployment take?",
    answer:
      "Deployment timelines depend on your lending workflows, required integrations, data migration scope, and internal approval process. A standard pilot deployment may take approximately four to eight weeks, while more complex implementations may require additional configuration and testing.",
  },
  {
    question: "How does WemaWare protect customer and borrower data?",
    answer:
      "WemaWare is designed with secure access controls, role-based permissions, auditability, and data-protection practices in mind. The final security model, hosting region, retention rules, and privacy controls will be confirmed during implementation based on your regulatory and operational requirements.",
  },
  {
    question: "Can customers opt in or opt out of data usage?",
    answer:
      "Data collection and processing policies can be configured around the agreed implementation model. Organisations may define consent, retention, deletion, and permitted-use rules for borrower and operational data. Final opt-in and opt-out policies will be documented before commercial deployment.",
  },
  {
    question: "Can WemaWare integrate with our existing systems?",
    answer:
      "Yes. WemaWare is intended to support API-based integrations with services such as identity providers, credit bureaus, payment platforms, accounting tools, bank-statement services, messaging providers, and internal core systems. Integration availability may vary by plan and implementation scope.",
  },
  {
    question: "Who qualifies for the invitation-only pilot programme?",
    answer:
      "The pilot is intended for eligible neobanks, fintech lenders, non-deposit-taking credit providers, microfinance institutions, and trade-finance lenders with a defined SME lending use case. Qualification may consider portfolio size, operational readiness, integration requirements, and the ability to provide structured feedback.",
  },
  {
    question: "What is included during the pilot programme?",
    answer:
      "Pilot participants may receive access to selected platform capabilities, implementation support, workflow configuration, product guidance, and a structured feedback process. Exact pilot features, user limits, timelines, and support arrangements will be confirmed during qualification.",
  },
  {
    question: "What happens after the pilot ends?",
    answer:
      "After the pilot, participating organisations may review implementation results, usage feedback, operational impact, and outstanding requirements. Eligible customers can then transition to an appropriate commercial tier based on borrower limits, portfolio size, support requirements, integrations, and required capabilities.",
  },
  {
    question: "Can we change plans as our lending portfolio grows?",
    answer:
      "Yes. The planned product structure allows customers to move between commercial tiers as borrower volumes, portfolio limits, reporting requirements, servicing needs, and integration complexity increase. Final upgrade rules and commercial terms will be confirmed before launch.",
  },
];
