import Reveal from "../Reveal";
import TextReveal from "../TextReveal";
import { testimonials } from "./testimonialsData";
import styles from "./ClientTestimonials.module.scss";

export default function ClientTestimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.backgroundAccent} aria-hidden="true" />

      <div className={styles.container}>
        <header className={styles.header}>
          <Reveal className={styles.sectionLabel}>Client Stories</Reveal>

          <h2 className={styles.heading}>
            <TextReveal text="Trusted by lenders" />{" "}
            <TextReveal
              text="building what’s next"
              highlightWord="next"
              highlightClass={styles.highlight}
            />
          </h2>

          <Reveal as="p" className={styles.intro} delay={120}>
            See how lending teams use WemaWare to make assessment and case
            management more efficient.
          </Reveal>
        </header>

        <div className={styles.testimonialList}>
          {testimonials.map((testimonial, index) => (
            <Reveal
              as="article"
              key={testimonial.id}
              className={styles.testimonialCard}
              variant="up"
              delay={index * 100}
              aria-labelledby={`${testimonial.id}-author`}
            >
              <div className={styles.portraitFrame}>
                <img
                  src={testimonial.image.src}
                  alt={testimonial.image.alt}
                  className={styles.portrait}
                  loading="lazy"
                  width="1200"
                  height="1600"
                />

                <div className={styles.imageAccent} aria-hidden="true" />
              </div>

              <div className={styles.content}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>

                <blockquote className={styles.quote}>
                  {testimonial.quote.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </blockquote>

                <div className={styles.author}>
                  <span className={styles.authorLine} aria-hidden="true" />

                  <div>
                    <h3
                      id={`${testimonial.id}-author`}
                      className={styles.authorName}
                    >
                      {testimonial.author.name}
                    </h3>
                    <p className={styles.authorRole}>
                      {testimonial.author.role}, {testimonial.author.organization}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
