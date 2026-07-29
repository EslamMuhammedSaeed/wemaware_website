import { motion } from "framer-motion";
import TextReveal from "../TextReveal";
import Reveal from "../Reveal";
import { useSectionParallax } from "../../hooks/useParallax";
import styles from "./HowItWorks.module.scss";

const launchSteps = [
  {
    step: "01",
    title: "Configure",
    desc: "Set up product parameters, credit rules, approval limits, permissions, and user roles based on your lending model.",
  },
  {
    step: "02",
    title: "Onboard",
    desc: "Train credit teams, configure operational workflows, and prepare your users for structured day-to-day lending operations.",
  },
  {
    step: "03",
    title: "Launch",
    desc: "Go live with digital origination, underwriting, portfolio management, and loan servicing in weeks.",
  },
];

export default function HowItWorks() {
  const { ref, y } = useSectionParallax();

  return (
    <section id="how-it-works" className={styles.howItWorks} ref={ref}>
      <motion.div className={styles.container} style={{ y }}>
        <div className={styles.header}>
          <Reveal className={styles.sectionLabel}>How It Works</Reveal>

          <h2 className={styles.heading}>
            <TextReveal text="From configuration to" />

            <br />

            <TextReveal
              text="launch in weeks"
              highlightWord="weeks"
              highlightClass={styles.highlight}
            />
          </h2>

          <Reveal as="p" className={styles.subtitle} delay={200}>
            A structured implementation process helps your team configure the
            platform, prepare internal users, and launch lending operations
            without rebuilding infrastructure from scratch.
          </Reveal>
        </div>

        <div className={styles.timeline}>
          <div className={styles.connector} aria-hidden="true" />

          {launchSteps.map((item, index) => (
            <Reveal
              key={item.step}
              className={styles.step}
              variant={index % 2 === 0 ? "left" : "right"}
              delay={index * 130}
            >
              <div className={styles.stepTop}>
                <span className={styles.stepNumber}>{item.step}</span>
              </div>

              <div className={styles.stepContent}>
                <h3>{item.title}</h3>

                <p>{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
