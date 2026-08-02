import { useEffect, useState } from "react";
import logoImg from "../../assets/logo.png";
import {
  pilotAccessHref,
  siteNavigationLinks,
} from "../../constants/siteNavigation";
import { trackApplyForPilotClick } from "../../lib/analytics/analytics";
import styles from "./Navbar.module.scss";

export default function Navbar() {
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
            href="#"
            className={styles.logo}
            aria-label="WemaWare home"
            onClick={closeMobileMenu}
          >
            <img src={logoImg} alt="WemaWare" />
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
              href={pilotAccessHref}
              className={styles.ctaButton}
              onClick={() => {
                void trackApplyForPilotClick("navbar");
              }}
            >
              Apply for Pilot Access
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
          href={pilotAccessHref}
          className={styles.mobileCtaButton}
          onClick={() => {
            closeMobileMenu();

            void trackApplyForPilotClick("mobile_navigation");
          }}
        >
          Apply for Pilot Access
        </a>
      </div>
    </>
  );
}
