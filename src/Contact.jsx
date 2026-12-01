import { useState } from "react";
import "./Contact.css";
import contacts from "./data/contact_details.json";

function Contact() {
  const [copyMessage, setCopyMessage] = useState("");
  const emailContact = contacts.find((contact) => contact.name.toLowerCase() === "email");
  const otherContacts = contacts.filter((contact) => contact.name.toLowerCase() !== "email");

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
      <section id="contact" className="section contact-section ambient-grid">
        <div className="contact-ambient-orb ambient-orb" aria-hidden="true" />
        <div className="container">
          <div className="contact-heading">
            <p className="section-kicker">Start a conversation</p>
            <h2>Let’s build something <span className="accent-text">meaningful.</span></h2>
            <p className="contact-intro">
              I’m always interested in connecting with people working on
              thoughtful software, backend systems, and data-driven products.
              Feel free to reach out.
            </p>
          </div>

          <div className="contact-interface glass-surface">
            <div className="contact-interface-bar">
              <div className="contact-window-dots" aria-hidden="true"><i /><i /><i /></div>
              <span>CONTACT_INTERFACE</span>
              <span className="contact-interface-version">V1.0</span>
            </div>
            <div className="contact-interface-body">
              <div className="contact-interface-copy">
                <span className="contact-interface-label">CONNECTION CHANNELS</span>
                <h3>Find the right way to connect.</h3>
                <p>Choose a channel below, or send an email to get the conversation started.</p>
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

              <div className="contact-grid" aria-label="Other contact channels">
                {otherContacts.map((contact) => {
                  const opensNewTab = contact.link.startsWith("https://");
                  return (
                    <a
                      href={contact.link}
                      key={contact.id}
                      target={opensNewTab ? "_blank" : undefined}
                      rel={opensNewTab ? "noopener noreferrer" : undefined}
                      className="contact-card"
                      aria-label={`${contact.name}: ${contact.value}`}
                    >
                      <span className="contact-icon" aria-hidden="true">{contact.icon}</span>
                      <span className="contact-info">
                        <span className="contact-name">{contact.name}</span>
                        <span className="contact-value">{contact.value}</span>
                      </span>
                      <span className="contact-arrow" aria-hidden="true">↗</span>
                    </a>
                  );
                })}
              </div>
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
        </div>
      </section>
      <footer className="site-footer">
        <div className="container site-footer-inner">
          <a href="#home" className="footer-brand">Ashkin Fino R<span>.</span></a>
          <p>© {new Date().getFullYear()} Ashkin Fino R. Built with care.</p>
          <a href="#home" className="footer-top-link">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}

export default Contact;
