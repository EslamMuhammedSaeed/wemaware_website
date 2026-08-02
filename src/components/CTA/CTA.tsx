import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { trackApplyForPilotClick } from "../../lib/analytics/analytics";
import TextReveal from "../TextReveal";
import Reveal from "../Reveal";
import styles from "./CTA.module.scss";

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);

  return (
    <section className={styles.cta} ref={sectionRef}>
      <motion.div className={styles.bgGlow} style={{ scale: glowScale }} />

      <motion.div className={styles.container} style={{ y: contentY }}>
        <h2 className={styles.heading}>
          <TextReveal text="Ready to Transform" />
          <br />
          <TextReveal
            text="SME Lending?"
            highlightWord="Lending?"
            highlightClass={styles.highlight}
          />
        </h2>

        <Reveal as="p" className={styles.subtitle} delay={200}>
          Join forward-thinking lenders who are already using WemaWare to close
          the credit gap and serve small businesses profitably.
        </Reveal>

        <Reveal className={styles.buttons} delay={300}>
          <a
            href="#request-demo"
            className={styles.btnPrimary}
            onClick={() => {
              void trackApplyForPilotClick("cta_section");
            }}
          >
            Request a Demo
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
          </a>
          {/* <button className={styles.btnSecondary}>Contact Sales</button> */}
        </Reveal>

        <Reveal className={styles.trustRow} delay={400}>
          {[
            { value: "Cloud-Based", label: "SaaS Platform" },
            { value: "Weeks", label: "To Launch" },
            { value: "Full Lifecycle", label: "Loan Management" },
            // { value: "24/7", label: "Support Available" },
          ].map((item) => (
            <div key={item.label} className={styles.trustItem}>
              <span className={styles.trustValue}>{item.value}</span>
              <span className={styles.trustLabel}>{item.label}</span>
            </div>
          ))}
        </Reveal>
      </motion.div>
    </section>
  );
}
