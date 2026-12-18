import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { schoolData } from "../../data/schoolData";
import styles from "./SiteFooter.module.css";

const currentYear = new Date().getFullYear();

function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div>
          <div className={styles.footerBrand}>
            <img
              src="/logo.png"
              alt="Castle Royal Logo"
              className={styles.logo}
              width={48}
              height={48}
            />
            <span>
              <strong>{schoolData.name}</strong>
              <small>{schoolData.motto}</small>
            </span>
          </div>
          <p className={styles.footerCopy}>
            A fictional secondary school website project developed for
            educational purposes.
          </p>
        </div>

        <div>
          <h3>Visit</h3>
          <ul className={styles.footerList}>
            <li>
              <FaMapMarkerAlt /> {schoolData.address}
            </li>
            <li>
              <FaPhoneAlt /> {schoolData.phone}
            </li>
            <li>
              <FaEnvelope /> {schoolData.email}
            </li>
          </ul>
        </div>

        <div>
          <h3>Quick links</h3>
          <ul className={styles.footerList}>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/academics">Academics</Link>
            </li>
            <li>
              <Link to="/admissions">Admissions</Link>
            </li>
            <li>
              <Link to="/portal/student">Portal</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>Connect</h3>
          <div className={styles.socialRow}>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <div className={`container ${styles.footerBottomInner}`}>
          <p className={styles.footerLegal}>
            © {currentYear} {schoolData.name}.{" "}
            <span>Demonstration website.</span>
          </p>
          <p className={styles.footerCredit}>
            <span>Developed by</span>
            <a
              className={styles.creatorLink}
              href={schoolData.creator.website}
              target="_blank"
              rel="noreferrer"
            >
              {schoolData.creator.name}
            </a>
          </p>
        </div>
      </div>
      <a
        className={styles.whatsappButton}
        href={schoolData.creator.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with the creator on WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </footer>
  );
}

export default SiteFooter;
