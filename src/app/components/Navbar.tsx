"use client";

import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={`${styles.container} container`}>
        <a href="#" className={styles.logo} id="nav-logo">
          Wan<span className={styles.logoDot}>.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.navDesktop}>
          <a href="#about" className={styles.navLink} id="nav-link-about">About</a>
          <a href="#services" className={styles.navLink} id="nav-link-services">Services</a>
          <a href="#team" className={styles.navLink} id="nav-link-team">Projects</a>
          <a href="#contact" className={styles.navLink} id="nav-link-contact">Contact</a>
        </nav>

        <div className={styles.navActions}>
          <a href="#contact" className="btn btn-primary" id="nav-btn-hire">
            Hire Me
          </a>
          <button 
            className={`${styles.menuToggle} ${isMobileMenuOpen ? styles.active : ""}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
            id="nav-menu-toggle"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`${styles.navMobile} ${isMobileMenuOpen ? styles.open : ""}`}>
        <nav className={styles.mobileLinks}>
          <a href="#about" onClick={toggleMobileMenu} id="mobile-link-about">About</a>
          <a href="#services" onClick={toggleMobileMenu} id="mobile-link-services">Services</a>
          <a href="#team" onClick={toggleMobileMenu} id="mobile-link-team">Projects</a>
          <a href="#contact" onClick={toggleMobileMenu} id="mobile-link-contact">Contact</a>
          <a href="#contact" className="btn btn-primary" onClick={toggleMobileMenu} id="mobile-btn-hire">
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  );
}
