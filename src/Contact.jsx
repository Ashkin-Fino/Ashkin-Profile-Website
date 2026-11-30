import { useState } from "react";
import "./Contact.css";
import contacts from "./data/contact_details.json";

function Contact() {
  const [copyMessage, setCopyMessage] = useState("");
  const emailContact = contacts.find((contact) => contact.name.toLowerCase() === "email");

  const copyEmail = async () => {
    if (!emailContact?.value || !navigator.clipboard?.writeText) {
      setCopyMessage("Copy isn’t available in this browser. Use the email link instead.");
      return;
    }
    try {
      await navigator.clipboard.writeText(emailContact.value);
      setCopyMessage("Email address copied.");
    } catch {
      setCopyMessage("Couldn’t copy automatically. Use the email link instead.");
    }
  };

  return (
    <>
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="contact-panel">
            <p className="section-kicker">Have a project in mind?</p>
            <h2>Let’s build something meaningful.</h2>
            <p className="contact-intro">
              I’m always interested in connecting with people working on
              thoughtful software, backend systems, and data-driven products.
              Feel free to reach out.
            </p>
            <div className="contact-actions">
              {emailContact && (
                <a className="button button--primary" href={emailContact.link}>
                  Send me an email <span aria-hidden="true">↗</span>
                </a>
              )}
              <a className="button button--secondary" href="/resume.pdf" download="Ashkin_Fino_Resume.pdf">
                Download resume <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="contact-grid">
            {contacts.filter((contact) => contact.name.toLowerCase() !== "email").map((contact) => (
              <a href={contact.link} key={contact.id} target={contact.name === "Email" || contact.name === "Phone" ? undefined : "_blank"} rel={contact.name === "Email" || contact.name === "Phone" ? undefined : "noopener noreferrer"} className="contact-card">
                <span className="contact-icon" aria-hidden="true">{contact.icon}</span>
                <span className="contact-info">
                  <span className="contact-name">{contact.name}</span>
                  <span className="contact-value">{contact.value}</span>
                </span>
                <span className="contact-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          {emailContact && (
            <div className="contact-copy-row">
              <button type="button" className="contact-copy-button" onClick={copyEmail}>
                <span aria-hidden="true">▢</span> Copy email address
              </button>
              <span className="contact-copy-message" role="status" aria-live="polite">{copyMessage}</span>
            </div>
          )}
        </div>
      </section>
      <footer className="site-footer">
        <div className="container site-footer-inner">
          <a href="#home" className="footer-brand">Ashkin Fino R<span>.</span></a>
          <p>© {new Date().getFullYear()} Ashkin Fino R. Built with care.</p>
          <a href="#home" className="footer-top-link">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default Contact;
