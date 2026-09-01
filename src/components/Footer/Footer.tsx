import Reveal from "../Reveal";
import logoImg from "../../assets/NewLogo.png";
import { siteNavigationLinks } from "../../constants/siteNavigation";
import styles from "./Footer.module.scss";

const footerNavigationLinks = [
  ...siteNavigationLinks,
  {
    label: "Apply for Pilot Access",
    href: "/apply-pilot",
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <Reveal className={styles.top}>
          <div className={styles.brand}>
            <a href="/" className={styles.logo} aria-label="WemaWare home">
              <img src={logoImg} alt="WemaWare" />
              <span className={styles.trademark}>&reg;</span>
            </a>

            <p className={styles.brandDesc}>
              WemaWare is a SaaS product provided by Kuo Sharper Initiative
              LLC, USA.
            </p>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            {footerNavigationLinks.map((link) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
              >
                {link.label}
              </a>
            ))}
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
