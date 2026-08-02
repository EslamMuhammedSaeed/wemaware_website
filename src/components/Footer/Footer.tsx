import Reveal from "../Reveal";
import logoImg from "../../assets/logo.png";
import {
  pilotAccessHref,
  siteNavigationLinks,
} from "../../constants/siteNavigation";
import { trackApplyForPilotClick } from "../../lib/analytics/analytics";
import styles from "./Footer.module.scss";

const footerNavigationLinks = [
  ...siteNavigationLinks,
  {
    label: "Apply for Pilot Access",
    href: pilotAccessHref,
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <Reveal className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo} aria-label="WemaWare home">
              <img src={logoImg} alt="WemaWare" />
            </a>

            <p className={styles.brandDesc}>
              Empowering lenders in growth markets to profitably serve small
              businesses with intelligent, end-to-end loan management.
            </p>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            {footerNavigationLinks.map((link) => {
              const isPilotAccess = link.label === "Apply for Pilot Access";

              return (
                <a
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  onClick={
                    isPilotAccess
                      ? () => {
                          void trackApplyForPilotClick("footer");
                        }
                      : undefined
                  }
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className={styles.socials} />
        </Reveal>

        <div className={styles.bottom}>
          <span className={styles.copyright}>
            &copy; {new Date().getFullYear()} WemaWare by Kuo Sharper
            Initiative, LLC. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
