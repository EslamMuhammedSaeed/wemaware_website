import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import TextReveal from "../TextReveal";
import Reveal from "../Reveal";
import { useSectionParallax } from "../../hooks/useParallax";
import { faqGroups } from "./faqData";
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

  let runningIndex = 0;
  const numberedGroups = faqGroups.map((group) => {
    const startIndex = runningIndex;
    runningIndex += group.items.length;

    return { ...group, startIndex };
  });

  return (
    <section id="faq" className={styles.faq} ref={ref}>
      <motion.div className={styles.container} style={{ y }}>
        <div className={styles.header}>
          <Reveal className={styles.sectionLabel}>
            Frequently Asked Questions
          </Reveal>

          <h2 className={styles.heading}>
            <TextReveal text="Everything you need to know" />

            <br />

            <TextReveal
              text="about WemaWare today"
              highlightWord="today"
              highlightClass={styles.highlight}
            />
          </h2>

          <Reveal as="p" className={styles.subtitle} delay={200}>
            Answers covering what WemaWare is, the capabilities that are live
            today, how risk review and analysis work, and what is coming next.
          </Reveal>
        </div>

        <Reveal className={styles.accordion} delay={250}>
          {numberedGroups.map((group) => (
            <section key={group.category} className={styles.group}>
              <h3 className={styles.groupLabel}>{group.category}</h3>

              <div className={styles.groupItems}>
                {group.items.map((item, itemIndex) => {
                  const index = group.startIndex + itemIndex;
                  const isOpen = openIndex === index;
                  const buttonId = `faq-button-${index}`;
                  const panelId = `faq-panel-${index}`;

                  return (
                    <article
                      key={item.question}
                      className={`${styles.item} ${isOpen ? styles.open : ""}`}
                    >
                      <h4 className={styles.question}>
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

                          <span className={styles.questionText}>
                            {item.question}
                          </span>

                          <span className={styles.icon} aria-hidden="true">
                            <span />
                            <span />
                          </span>
                        </button>
                      </h4>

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
              </div>
            </section>
          ))}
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
