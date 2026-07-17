import { motion } from 'framer-motion';
import TextReveal from '../TextReveal';
import Reveal from '../Reveal';
import { useSectionParallax } from '../../hooks/useParallax';
import styles from './Integrations.module.scss';

const audiences = [
  {
    icon: '🏦',
    title: 'Banks',
    desc: 'Commercial and regional banks seeking to profitably enter or expand their SME lending portfolios with lower operational risk.',
  },
  {
    icon: '🤝',
    title: 'SACCOs & Credit Unions',
    desc: 'Member-owned cooperatives that need modern tools to manage growing loan books while maintaining governance standards.',
  },
  {
    icon: '💰',
    title: 'Microfinance Institutions',
    desc: 'MFIs looking to move beyond short-term micro-loans and offer structured growth capital products to small businesses.',
  },
  {
    icon: '⚡',
    title: 'Fintech Lenders',
    desc: 'Digital-first lenders that need a flexible, API-ready platform to power their lending operations without building from scratch.',
  },
];

export default function Integrations() {
  const { ref, y } = useSectionParallax();

  return (
    <section id="who" className={styles.integrations} ref={ref}>
      <motion.div className={styles.container} style={{ y }}>
        <div className={styles.header}>
          <Reveal className={styles.sectionLabel}>
            Ideal For
          </Reveal>
          <h2 className={styles.heading}>
            <TextReveal text="Built for Lenders Who Serve" />
            <br />
            <TextReveal
              text="Growth Markets"
              highlightWord="Markets"
              highlightClass={styles.highlight}
            />
          </h2>
          <Reveal as="p" className={styles.subtitle} delay={200}>
            Whether you're a regional bank, a cooperative, an MFI, or a fintech —
            WemaWare adapts to your lending model.
          </Reveal>
        </div>

        <div className={styles.grid}>
          {audiences.map((a, i) => (
            <Reveal
              key={a.title}
              className={styles.card}
              delay={i * 100}
            >
              <span className={styles.cardIcon}>{a.icon}</span>
              <h3 className={styles.cardTitle}>{a.title}</h3>
              <p className={styles.cardDesc}>{a.desc}</p>
            </Reveal>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
