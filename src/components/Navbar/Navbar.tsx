import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logoImg from "../../assets/NewLogo.png";
import { siteNavigationLinks } from "../../constants/siteNavigation";
import { trackApplyForPilotClick } from "../../lib/analytics/analytics";
import styles from "./Navbar.module.scss";

export default function Navbar() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
        aria-label="Primary navigation"
      >
        <div className={styles.container}>
          <a
            href="/"
            className={styles.logo}
            aria-label="WemaWare home"
            onClick={(e) => {
              e.preventDefault();
              closeMobileMenu();
              navigate("/");
            }}
          >
            <img src={logoImg} alt="WemaWare" />
            <span className={styles.trademark}>&reg;</span>
          </a>

          <div className={styles.navLinks}>
            {siteNavigationLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className={styles.cta}>
            <a
              href="/apply-pilot"
              className={styles.ctaButton}
              onClick={(e) => {
                e.preventDefault();
                void trackApplyForPilotClick("navbar");
                navigate("/apply-pilot");
              }}
            >
              Apply for Pilot Access
            </a>
            <a
              href="/ask-for-question"
              className={styles.ctaButtonOutline}
              onClick={(e) => {
                e.preventDefault();
                navigate("/ask-for-question");
              }}
            >
              Ask a Question
            </a>
          </div>

          <button
            type="button"
            className={`${styles.mobileToggle} ${
              mobileOpen ? styles.open : ""
            }`}
            onClick={() => {
              setMobileOpen((currentValue) => !currentValue);
            }}
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ""}`}
      >
        {siteNavigationLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMobileMenu}>
            {link.label}
          </a>
        ))}

        <a
          href="/apply-pilot"
          className={styles.mobileCtaButton}
          onClick={(e) => {
            e.preventDefault();
            closeMobileMenu();
            void trackApplyForPilotClick("mobile_navigation");
            navigate("/apply-pilot");
          }}
        >
          Apply for Pilot Access
        </a>

        <a
          href="/ask-for-question"
          className={styles.mobileCtaButton}
          onClick={(e) => {
            e.preventDefault();
            closeMobileMenu();
            navigate("/ask-for-question");
          }}
        >
          Ask a Question
        </a>
      </div>
    </>
  );
}
