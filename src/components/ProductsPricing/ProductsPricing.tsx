import { Fragment } from "react";
import { motion } from "framer-motion";
import TextReveal from "../TextReveal";
import Reveal from "../Reveal";
import { useSectionParallax } from "../../hooks/useParallax";
import {
  featureGroups,
  plans,
  tierOrder,
  type TierName,
} from "./productsPricingData";
import styles from "./ProductsPricing.module.scss";

function isFeatureIncluded(
  availableFrom: TierName,
  currentTier: TierName
): boolean {
  return tierOrder.indexOf(currentTier) >= tierOrder.indexOf(availableFrom);
}

export default function ProductsPricing() {
  const { ref, y } = useSectionParallax();

  return (
    <section id="products-pricing" className={styles.productsPricing} ref={ref}>
      <motion.div className={styles.container} style={{ y }}>
        <div className={styles.header}>
          <Reveal className={styles.sectionLabel}>Products & Pricing</Reveal>

          <h2 className={styles.heading}>
            <TextReveal text="Choose the infrastructure that" />

            <br />

            <TextReveal
              text="fits your growth"
              highlightWord="growth"
              highlightClass={styles.highlight}
            />
          </h2>

          <Reveal as="p" className={styles.subtitle} delay={200}>
            Start with the capabilities your lending operation needs today, then
            scale into advanced analysis, servicing, automation, and enterprise
            integrations.
          </Reveal>
        </div>

        <Reveal className={styles.comparison} delay={250}>
          <div className={styles.comparisonHeader}>
            <div>
              <span className={styles.comparisonLabel}>
                Full Feature Matrix
              </span>

              <h3>Compare every plan capability</h3>
            </div>

            <p>
              Review the limits, support level, and included capabilities across
              all five plans.
            </p>
          </div>

          {/* Desktop comparison table */}
          <div className={styles.desktopMatrix}>
            <div className={styles.tableScroll}>
              <table className={styles.matrix}>
                <thead>
                  <tr>
                    <th scope="col">Feature / Metric</th>

                    {plans.map((plan) => (
                      <th
                        key={plan.name}
                        scope="col"
                        className={
                          plan.highlighted ? styles.highlightedColumn : ""
                        }
                      >
                        {plan.name}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  <tr className={styles.metricRow}>
                    <th scope="row">Pricing</th>

                    {plans.map((plan) => (
                      <td
                        key={plan.name}
                        className={
                          plan.highlighted ? styles.highlightedColumn : ""
                        }
                      >
                        <strong>{plan.price}</strong>
                      </td>
                    ))}
                  </tr>

                  <tr className={styles.metricRow}>
                    <th scope="row">Trial</th>

                    {plans.map((plan) => (
                      <td
                        key={plan.name}
                        className={
                          plan.highlighted ? styles.highlightedColumn : ""
                        }
                      >
                        {plan.trial}
                      </td>
                    ))}
                  </tr>

                  <tr className={styles.metricRow}>
                    <th scope="row">Borrower Limit</th>

                    {plans.map((plan) => (
                      <td
                        key={plan.name}
                        className={
                          plan.highlighted ? styles.highlightedColumn : ""
                        }
                      >
                        {plan.borrowerLimit}
                      </td>
                    ))}
                  </tr>

                  <tr className={styles.metricRow}>
                    <th scope="row">Portfolio Limit</th>

                    {plans.map((plan) => (
                      <td
                        key={plan.name}
                        className={
                          plan.highlighted ? styles.highlightedColumn : ""
                        }
                      >
                        {plan.portfolioLimit}
                      </td>
                    ))}
                  </tr>

                  <tr className={styles.metricRow}>
                    <th scope="row">Support Level</th>

                    {plans.map((plan) => (
                      <td
                        key={plan.name}
                        className={
                          plan.highlighted ? styles.highlightedColumn : ""
                        }
                      >
                        {plan.support}
                      </td>
                    ))}
                  </tr>

                  {featureGroups.map((group) => (
                    <Fragment key={group.title}>
                      <tr className={styles.groupRow}>
                        <th colSpan={plans.length + 1}>{group.title}</th>
                      </tr>

                      {group.features.map((feature) => (
                        <tr key={feature.name} className={styles.featureRow}>
                          <th scope="row">{feature.name}</th>

                          {plans.map((plan) => {
                            const included = isFeatureIncluded(
                              feature.availableFrom,
                              plan.name
                            );

                            return (
                              <td
                                key={plan.name}
                                className={
                                  plan.highlighted
                                    ? styles.highlightedColumn
                                    : ""
                                }
                              >
                                <span className={styles.srOnly}>
                                  {included ? "Included" : "Not included"}
                                </span>

                                {included ? (
                                  <span
                                    className={styles.included}
                                    aria-hidden="true"
                                  >
                                    ✓
                                  </span>
                                ) : (
                                  <span
                                    className={styles.notIncluded}
                                    aria-hidden="true"
                                  >
                                    —
                                  </span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Responsive tablet and mobile cards */}
          <div className={styles.mobilePlans}>
            {plans.map((plan, planIndex) => (
              <article
                key={plan.name}
                className={`${styles.mobilePlanCard} ${
                  plan.highlighted ? styles.mobilePlanHighlighted : ""
                }`}
              >
                <div className={styles.mobilePlanHeader}>
                  <div>
                    <span className={styles.planNumber}>
                      {String(planIndex + 1).padStart(2, "0")}
                    </span>

                    <h3>{plan.name}</h3>
                  </div>

                  {plan.highlighted && (
                    <span className={styles.recommendedBadge}>Recommended</span>
                  )}
                </div>

                <div className={styles.mobilePrice}>
                  <span>Pricing</span>
                  <strong>{plan.price}</strong>
                </div>

                <dl className={styles.mobileMetrics}>
                  <div>
                    <dt>Trial</dt>
                    <dd>{plan.trial}</dd>
                  </div>

                  <div>
                    <dt>Borrower Limit</dt>
                    <dd>{plan.borrowerLimit}</dd>
                  </div>

                  <div>
                    <dt>Portfolio Limit</dt>
                    <dd>{plan.portfolioLimit}</dd>
                  </div>

                  <div>
                    <dt>Support Level</dt>
                    <dd>{plan.support}</dd>
                  </div>
                </dl>

                <details className={styles.mobileFeatures}>
                  <summary>
                    <span>View included features</span>

                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>

                  <div className={styles.mobileFeatureContent}>
                    {featureGroups.map((group) => {
                      const includedFeatures = group.features.filter(
                        (feature) =>
                          isFeatureIncluded(feature.availableFrom, plan.name)
                      );

                      if (includedFeatures.length === 0) {
                        return null;
                      }

                      return (
                        <section
                          key={group.title}
                          className={styles.mobileFeatureGroup}
                        >
                          <h4>{group.title}</h4>

                          <ul>
                            {includedFeatures.map((feature) => (
                              <li key={feature.name}>
                                <span aria-hidden="true">✓</span>
                                {feature.name}
                              </li>
                            ))}
                          </ul>
                        </section>
                      );
                    })}
                  </div>
                </details>
              </article>
            ))}
          </div>
        </Reveal>
      </motion.div>
    </section>
  );
}
