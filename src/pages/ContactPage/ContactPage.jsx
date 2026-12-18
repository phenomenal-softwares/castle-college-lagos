import { useState } from "react";
import { toast } from "react-toastify";
import { motion, useReducedMotion } from "motion/react";
import { schoolData } from "../../data/schoolData";
import PageFrame from "../../components/PageFrame/PageFrame";
import FormField from "../../components/FormField/FormField";
import {
  FaExternalLinkAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import styles from "./ContactPage.module.css";

function ContactPage() {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.includes("@"))
      nextErrors.email = "Please enter a valid email address.";
    if (!form.message.trim() || form.message.trim().length < 12)
      nextErrors.message = "Please add a short message.";

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast.error("Please correct the highlighted fields and try again.");
      return;
    }

    setErrors({});
    toast.success("Message sent (demo only).");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <PageFrame className={styles.page}>
      <section className="page-banner banner-contact">
        <div className="container">
          <p className="eyebrow">Contact</p>
          <h1>We would love to hear from you.</h1>
        </div>
      </section>

      <section className="content-section">
        <div className="container contact-grid">
          <div className="contact-cards">
            <motion.article
              className="info-card compact-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <div className="icon-wrap">
                <FaMapMarkerAlt />
              </div>
              <h3>Address</h3>
              <p>{schoolData.address}</p>
            </motion.article>
            <motion.article
              className="info-card compact-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                delay: shouldReduceMotion ? 0 : 0.1,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <div className="icon-wrap">
                <FaPhoneAlt />
              </div>
              <h3>Call us</h3>
              <p>{schoolData.phone}</p>
            </motion.article>
            <motion.article
              className="info-card compact-card"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.4,
                delay: shouldReduceMotion ? 0 : 0.2,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <div className="icon-wrap">
                <FaEnvelope />
              </div>
              <h3>Email</h3>
              <p>{schoolData.email}</p>
            </motion.article>
          </div>

          <motion.form
            className="enquiry-form"
            onSubmit={handleSubmit}
            noValidate
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              delay: shouldReduceMotion ? 0 : 0.1,
            }}
          >
            <h3>Send a message</h3>
            <p className="demo-note">Demo contact form only.</p>
            <FormField
              label="Your name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              error={errors.name}
            />
            <FormField
              label="Your email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              error={errors.email}
            />
            <label className="field textarea-field">
              <span>Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="How can we help?"
              />
              {errors.message ? (
                <small className="field-error">{errors.message}</small>
              ) : null}
            </label>
            <button type="submit" className="button button-primary">
              Send demo message
            </button>
          </motion.form>
        </div>
      </section>

      <motion.section
        className={`content-section ${styles.locationSection}`}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
      >
        <div className={`container ${styles.locationPanel}`}>
          <div className={styles.locationHeader}>
            <div className={styles.locationIntro}>
              <p className={styles.locationEyebrow}>
                <FaMapMarkerAlt aria-hidden="true" />
                Lagos location preview
              </p>
              <h2 className={styles.locationTitle}>Find us in Lekki</h2>
              <p className={styles.locationDescription}>
                Explore our sample location in Lekki, Lagos. This map is a
                location preview for the demonstration website.
              </p>
            </div>
            <a
              className={`button button-secondary ${styles.mapLink}`}
              href="https://www.google.com/maps/search/?api=1&query=6.4474%2C3.4702"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
              <FaExternalLinkAlt aria-hidden="true" />
            </a>
          </div>
          <div className={styles.mapFrame}>
            <iframe
              src="https://www.google.com/maps?q=6.4474%2C3.4702&z=14&output=embed"
              title="Sample location in Lekki, Lagos"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </motion.section>
    </PageFrame>
  );
}

export default ContactPage;
