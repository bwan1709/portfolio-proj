import styles from "./Services.module.css";

interface ServiceItem {
  title: string;
  desc: string;
  icon: React.ReactNode;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      title: "API Design & Optimization",
      desc: "Designing and building high-performance RESTful & GraphQL APIs using PHP/Laravel and Python/Django with optimal schemas.",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"/>
          <polyline points="8 6 2 12 8 18"/>
        </svg>
      )
    },
    {
      title: "Database Engineering",
      desc: "Structuring database designs, handling robust migrations, writing strict validators, and optimizing queries using MySQL.",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5" rx="9" ry="3"/>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>
        </svg>
      )
    },
    {
      title: "Complex E-commerce Logic",
      desc: "Engineering custom multilevel commission (MLM) hierarchies, tax distributions, promotion rules, and order processing workflows.",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="9" cy="21" r="1"/>
          <circle cx="20" cy="21" r="1"/>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
        </svg>
      )
    },
    {
      title: "AI Integration & n8n",
      desc: "Automating workflows and marketing strategies using AI (OpenAI API) and automation tools like n8n.",
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l-7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
          <line x1="12" y1="22.08" x2="12" y2="12"/>
        </svg>
      )
    }
  ];

  return (
    <section className={`${styles.services} section-padding`} id="services">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-sub">Our Services</span>
          <h2 className="section-title">What I Do.</h2>
          <p className="section-desc">
            I specialize in developing backend architectures, designing robust database tables, 
            and creating AI-driven integrations. Here are my primary areas of expertise.
          </p>
        </div>

        {/* Services Grid */}
        <div className={styles.grid}>
          {services.map((service, idx) => (
            <div key={idx} className={`${styles.card} glow-card`}>
              <div className={styles.iconContainer}>
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
