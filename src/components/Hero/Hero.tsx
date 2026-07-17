import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import TextReveal from "../TextReveal";
import Reveal from "../Reveal";
import styles from "./Hero.module.scss";
import mainImg from "../../assets/main_image_5.png";
import logo from "../../assets/logo.png";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const previewY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const bgGlowScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);

  return (
    <section className={styles.hero} ref={sectionRef}>
      <motion.div
        className={`${styles.bgGlow} ${styles.glowOne}`}
        style={{ scale: bgGlowScale }}
      />
      <motion.div
        className={`${styles.bgGlow} ${styles.glowTwo}`}
        style={{ scale: bgGlowScale }}
      />

      <Reveal className={styles.heroLogo} variant="fade" immediate delay={200}>
        {/* <span className={styles.dot} />
        SME Lending Platform */}
        <img src={logo} alt="WemaWare" />
      </Reveal>

      <h1 className={styles.heading}>
        <TextReveal text="Built to Empower" immediate />
        <br />
        <TextReveal
          text="Intelligent Lending"
          highlightWord="Lending"
          highlightClass={styles.highlight}
          immediate
        />
      </h1>

      <Reveal as="p" className={styles.subtitle} immediate delay={400}>
        A cloud-based platform that gives lenders everything they need to
        originate, underwrite, and manage SME loans — closing the $5+ trillion
        credit gap in growth markets.
      </Reveal>

      <Reveal className={styles.buttons} immediate delay={600}>
        <a href="#request-demo" className={styles.btnPrimary}>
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
        {/* <button className={styles.btnSecondary}>See How It Works</button> */}
      </Reveal>

      <motion.div className={styles.preview} style={{ y: previewY }}>
        <Reveal className={styles.previewInner} immediate delay={800}>
          <div className={styles.previewToolbar}>
            <span />
            <span />
            <span />
            <div className={styles.toolbarUrl}>app.wemaware.com</div>
          </div>
          <div className={styles.previewContent}>
            {/* <div className={styles.previewSidebar}>
              {[
                { label: "Dashboard", active: true },
                { label: "Applications", active: false },
                { label: "Underwriting", active: false },
                { label: "Portfolio", active: false },
                { label: "Reports", active: false },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`${styles.sidebarItem} ${item.active ? styles.active : ""}`}
                >
                  <div className={styles.icon} />
                  {item.label}
                </div>
              ))}
            </div>
            <div className={styles.previewMain}>
              <div className={styles.dashboardGrid}>
                <div className={styles.dashStat}>
                  <span className={styles.dashLabel}>Active Loans</span>
                  <span className={styles.dashValue}>2,847</span>
                </div>
                <div className={styles.dashStat}>
                  <span className={styles.dashLabel}>PAR &gt; 30</span>
                  <span className={styles.dashValue}>3.2%</span>
                </div>
                <div className={styles.dashStat}>
                  <span className={styles.dashLabel}>Disbursed (MTD)</span>
                  <span className={styles.dashValue}>$4.2M</span>
                </div>
                <div className={styles.dashStat}>
                  <span className={styles.dashLabel}>Approval Rate</span>
                  <span className={styles.dashValue}>68%</span>
                </div>
              </div>
              <div className={styles.dashChart}>
                <div className={styles.chartTitle}>Portfolio Performance</div>
                <div className={styles.chartBars}>
                  {[65, 72, 58, 85, 76, 90, 82, 88].map((h, i) => (
                    <div
                      key={i}
                      className={styles.bar}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div> */}
            <img src={mainImg} alt="WemaWare" />
          </div>
        </Reveal>
      </motion.div>
    </section>
  );
}
