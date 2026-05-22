"use client";

import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoBanner from "./components/LogoBanner";
import Services from "./components/Services";
import Projects from "./components/Projects";
import styles from "./page.module.css";

export default function Home() {
  // Implement the modern mouse-hover glow effect for all .glow-card elements
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cards = document.querySelectorAll(".glow-card");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (card as HTMLElement).style.setProperty("--mouse-x", `${x}px`);
        (card as HTMLElement).style.setProperty("--mouse-y", `${y}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className={styles.layout}>
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <div className="animate-fade-in-up">
          <Hero />
        </div>

        {/* Core Tech Stack Banner */}
        <LogoBanner />

        {/* Services Section */}
        <Services />

        {/* Projects Section */}
        <Projects />

        {/* Contact Section */}
        <section className={`${styles.contact} section-padding`} id="contact">
          <div className="container">
            <div className={styles.contactWrapper}>
              <div className={styles.contactInfo}>
                <span className="section-sub">Let's Connect</span>
                <h2 className="section-title">Get In Touch.</h2>
                <p className={styles.contactText}>
                  I'm always open to discussing new software engineering roles, backend 
                  architectures, or DevOps pipeline setups. Let's make something amazing together.
                </p>
                <div className={styles.infoList}>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Email</span>
                    <a href="mailto:hoangbinhquan179@gmail.com" className={styles.infoValue} id="contact-email">
                      hoangbinhquan179@gmail.com
                    </a>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Phone</span>
                    <a href="tel:0921964792" className={styles.infoValue} id="contact-phone">
                      0921964792
                    </a>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Location</span>
                    <span className={styles.infoValue} id="contact-location">
                      Ho Chi Minh City, Vietnam
                    </span>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoLabel}>Socials</span>
                    <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
                      <a href="https://github.com/bwan1709" target="_blank" rel="noopener noreferrer" className={styles.infoValue} id="contact-github" style={{ fontSize: "1.05rem" }}>
                        GitHub
                      </a>
                      <span className={styles.infoLabel} style={{ fontSize: "1.05rem" }}>|</span>
                      <a href="https://www.linkedin.com/in/qu%C3%A2n-ho%C3%A0ng-b522a91a3/" target="_blank" rel="noopener noreferrer" className={styles.infoValue} id="contact-linkedin" style={{ fontSize: "1.05rem" }}>
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Minimalist Premium Contact Form */}
              <form 
                className={`${styles.form} glow-card`} 
                onSubmit={(e) => e.preventDefault()}
                id="contact-form"
              >
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.formLabel}>Your Name</label>
                  <input type="text" id="name" name="name" className={styles.formInput} placeholder="John Doe" required />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="email" className={styles.formLabel}>Your Email</label>
                  <input type="email" id="email" name="email" className={styles.formInput} placeholder="john@example.com" required />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.formLabel}>Message</label>
                  <textarea id="message" name="message" rows={4} className={styles.formInput} placeholder="Tell me about your project..." required></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: "100%" }} id="contact-btn-submit">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <p className={styles.copy}>
              &copy; {new Date().getFullYear()} Hoang Binh Quan. All rights reserved.
            </p>
            <div className={styles.footerLinks}>
              <a href="#about" id="footer-link-about">About</a>
              <a href="#services" id="footer-link-services">Services</a>
              <a href="#team" id="footer-link-projects">Projects</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
