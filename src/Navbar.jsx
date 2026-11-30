import { useEffect, useRef, useState } from "react";
import "./Navbar.css";

const menuItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const sections = menuItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-menu-open", menuOpen);
    if (!menuOpen) return () => document.body.classList.remove("nav-menu-open");

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("nav-menu-open");
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <a className="navbar-brand" href="#home" onClick={closeMenu} aria-label="Ashkin Fino R, home">
        <span className="navbar-brand-mark">A<span>.</span></span>
        <span className="navbar-brand-name">Ashkin Fino R</span>
      </a>
      <button
        ref={menuToggleRef}
        className={`navbar-toggle ${menuOpen ? "is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span /><span />
      </button>
      <nav id="primary-navigation" className={`navbar-links ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {menuItems.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={closeMenu}
            className={`navbar-link ${activeSection === id ? "active" : ""}`}
            aria-current={activeSection === id ? "location" : undefined}
            tabIndex={menuOpen || window.innerWidth > 900 ? 0 : -1}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
