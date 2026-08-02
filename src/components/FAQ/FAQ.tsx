import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import TextReveal from "../TextReveal";
import Reveal from "../Reveal";
import { useSectionParallax } from "../../hooks/useParallax";
import { faqItems } from "./faqData";
import { trackApplyForPilotClick } from "../../lib/analytics/analytics";
import styles from "./FAQ.module.scss";

export default function FAQ() {
  const { ref, y } = useSectionParallax();
  const shouldReduceMotion = useReducedMotion();

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  const answerTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.38,
        ease: [0.22, 1, 0.36, 1] as const,
      };

  return (
    <section id="faq" className={styles.faq} ref={ref}>
      <motion.div className={styles.container} style={{ y }}>
        <div className={styles.header}>
          <Reveal className={styles.sectionLabel}>
            Frequently Asked Questions
          </Reveal>

          <h2 className={styles.heading}>
            <TextReveal text="Questions about WemaWare and" />

            <br />

            <TextReveal
              text="the pilot programme"
              highlightWord="programme"
              highlightClass={styles.highlight}
            />
          </h2>

          <Reveal as="p" className={styles.subtitle} delay={200}>
            Temporary answers covering deployment, security, integrations, pilot
            eligibility, and the transition to commercial plans.
          </Reveal>
        </div>

        <Reveal className={styles.accordion} delay={250}>
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-button-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <article
                key={item.question}
                className={`${styles.item} ${isOpen ? styles.open : ""}`}
              >
                <h3 className={styles.question}>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                  >
                    <span className={styles.questionNumber}>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className={styles.questionText}>{item.question}</span>

                    <span className={styles.icon} aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      className={styles.answerWrapper}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={answerTransition}
                    >
                      <motion.div
                        className={styles.answer}
                        initial={
                          shouldReduceMotion
                            ? false
                            : {
                                y: -8,
                              }
                        }
                        animate={{
                          y: 0,
                        }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : {
                                y: -6,
                              }
                        }
                        transition={answerTransition}
                      >
                        <p>{item.answer}</p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </Reveal>

        <Reveal className={styles.footerNote} delay={300}>
          <p>
            Still have questions about your implementation or pilot eligibility?
          </p>

          <a
            href="#request-demo"
            onClick={() => {
              void trackApplyForPilotClick("faq");
            }}
          >
            Apply for Pilot Access
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </Reveal>
      </motion.div>
    </section>
  );
}
