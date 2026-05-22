import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={`${styles.hero} section-padding`} id="about">
      <div className={`${styles.container} container`}>
        {/* Left Side: Portrait Image with Custom Stripe Overlay */}
        <div className={styles.imageColumn}>
          <div className={styles.imageWrapper}>
            <Image
              src="/images/hero_portrait_v2.jpg"
              alt="Hoang Binh Quan - Back-end Engineer"
              width={450}
              height={550}
              priority
              className={styles.portrait}
            />
          </div>
        </div>

        {/* Right Side: Content & Details */}
        <div className={styles.contentColumn}>
          <span className={styles.subTitle}>About Personal</span>
          <h1 className={styles.title}>
            Hello, Im <span className="text-accent">Hoang Binh Quan</span>
          </h1>
          <p className={styles.description}>
            I'm a Back-end Engineer with over 2 years of experience building high-performance server-side systems. 
            I specialize in designing scalable RESTful and GraphQL APIs, managing databases, and integrating third-party services.
          </p>
          <p className={styles.description} style={{ marginTop: "-20px" }}>
            I have a strong foundation in PHP/Laravel and a track record of implementing complex business logic 
            such as MLM commission hierarchies and workflow automations. I am passionate about writing clean, 
            maintainable code and leveraging AI tools to accelerate development processes.
          </p>

          <div className={styles.signatureContainer}>
            <span className={styles.signature}>Hoang Binh Quan</span>
          </div>

          {/* Social Icons & CV */}
          <div className={styles.actionsRow}>
            <a 
              href="/HoangBinhQuan_CV.pdf" 
              download 
              className="btn btn-primary"
              id="hero-btn-cv"
              style={{ padding: "10px 24px", borderRadius: "50px", fontSize: "0.88rem" }}
            >
              Download CV (VI)
            </a>
            <Link 
              href="/cv-en" 
              target="_blank"
              className="btn btn-secondary"
              id="hero-btn-cv-en"
              style={{ padding: "10px 24px", borderRadius: "50px", fontSize: "0.88rem" }}
            >
              View/Print CV (EN)
            </Link>
            <div className={styles.socials}>
              <a href="https://github.com/bwan1709" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={styles.socialLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/qu%C3%A2n-ho%C3%A0ng-b522a91a3/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.socialLink}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
