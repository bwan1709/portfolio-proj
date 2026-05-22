"use client";

import Link from "next/link";

export default function EnglishCV() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="cv-container">
      {/* Self-contained styling for screen and print optimization */}
      <style jsx global>{`
        :root {
          --cv-bg: #ffffff;
          --cv-text: #2d3748;
          --cv-text-light: #718096;
          --cv-accent: #00bfa5;
          --cv-border: #e2e8f0;
        }

        body {
          background-color: #f7fafc;
          color: var(--cv-text);
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          margin: 0;
          padding: 0;
        }

        .cv-page-actions {
          display: flex;
          justify-content: space-between;
          max-width: 800px;
          margin: 20px auto 10px;
          padding: 0 20px;
        }

        .cv-btn {
          display: inline-flex;
          align-items: center;
          padding: 8px 16px;
          background: #ffffff;
          border: 1px solid #cbd5e0;
          border-radius: 6px;
          color: #4a5568;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cv-btn:hover {
          background: #f7fafc;
          border-color: #a0aec0;
          color: #2d3748;
        }

        .cv-btn-primary {
          background: #1a202c;
          color: #ffffff;
          border-color: #1a202c;
        }

        .cv-btn-primary:hover {
          background: #2d3748;
          color: #ffffff;
          border-color: #2d3748;
        }

        .cv-paper {
          background: var(--cv-bg);
          max-width: 800px;
          margin: 0 auto 40px;
          padding: 50px 60px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          box-sizing: border-box;
          min-height: 297mm; /* Standard A4 height ratio */
        }

        /* CV Layout */
        .cv-header {
          border-bottom: 2px solid var(--cv-accent);
          padding-bottom: 20px;
          margin-bottom: 25px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .cv-title-section h1 {
          font-size: 2.2rem;
          font-weight: 800;
          margin: 0 0 5px 0;
          letter-spacing: -0.02em;
          color: #1a202c;
        }

        .cv-title-section .subtitle {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--cv-accent);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin: 0;
        }

        .cv-contact-info {
          text-align: right;
          font-size: 0.88rem;
          color: var(--cv-text-light);
          line-height: 1.5;
        }

        .cv-contact-info a {
          color: var(--cv-text);
          text-decoration: none;
        }

        .cv-contact-info a:hover {
          text-decoration: underline;
        }

        .cv-section {
          margin-bottom: 25px;
        }

        .cv-section-title {
          font-size: 1.1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #1a202c;
          border-bottom: 1px solid var(--cv-border);
          padding-bottom: 6px;
          margin: 0 0 15px 0;
        }

        .cv-summary {
          font-size: 0.94rem;
          line-height: 1.6;
          color: #4a5568;
          text-align: justify;
        }

        /* Timeline Items */
        .cv-timeline {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .cv-item {
          display: flex;
          flex-direction: column;
        }

        .cv-item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 6px;
        }

        .cv-item-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: #1a202c;
        }

        .cv-item-org {
          font-size: 0.98rem;
          font-weight: 600;
          color: #4a5568;
          margin-left: 8px;
        }

        .cv-item-date {
          font-size: 0.88rem;
          color: var(--cv-text-light);
          font-weight: 500;
          white-space: nowrap;
        }

        .cv-item-bullets {
          margin: 0;
          padding-left: 18px;
          font-size: 0.92rem;
          color: #4a5568;
          line-height: 1.5;
        }

        .cv-item-bullets li {
          margin-bottom: 6px;
        }

        .cv-sub-section-title {
          font-size: 0.9rem;
          font-weight: 700;
          text-transform: uppercase;
          color: #718096;
          margin: 10px 0 6px 0;
          letter-spacing: 0.03em;
        }

        /* Two Column Content inside section */
        .cv-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .cv-skills-group {
          margin-bottom: 12px;
        }

        .cv-skills-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: #1a202c;
          margin-bottom: 4px;
        }

        .cv-skills-list {
          font-size: 0.9rem;
          color: #4a5568;
          line-height: 1.4;
        }

        /* Print styling rules */
        @media print {
          body {
            background-color: #ffffff;
            color: #000000;
            font-size: 12pt;
          }

          .cv-page-actions {
            display: none !important;
          }

          .cv-paper {
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
            max-width: 100% !important;
            width: 100% !important;
            min-height: auto !important;
          }

          .cv-header {
            border-bottom-color: #000000 !important;
          }

          .cv-section-title {
            border-bottom-color: #000000 !important;
          }

          a {
            text-decoration: none !important;
            color: #000000 !important;
          }

          @page {
            size: A4;
            margin: 15mm;
          }
        }
      `}</style>

      {/* Screen action panel */}
      <div className="cv-page-actions">
        <Link href="/" className="cv-btn" id="cv-back-btn">
          ← Back to Portfolio
        </Link>
        <button onClick={handlePrint} className="cv-btn cv-btn-primary" id="cv-print-btn">
          Print / Save PDF
        </button>
      </div>

      {/* Printable Sheet */}
      <div className="cv-paper">
        {/* Header */}
        <header className="cv-header">
          <div className="cv-title-section">
            <h1>Hoang Binh Quan</h1>
            <p className="subtitle">Back-end Engineer</p>
          </div>
          <div className="cv-contact-info">
            <div>Phone: <a href="tel:0921964792">0921964792</a></div>
            <div>Email: <a href="mailto:hoangbinhquan179@gmail.com">hoangbinhquan179@gmail.com</a></div>
            <div>Location: Ho Chi Minh City, Vietnam</div>
            <div>GitHub: <a href="https://github.com/bwan1709" target="_blank" rel="noopener noreferrer">github.com/bwan1709</a></div>
            <div>LinkedIn: <a href="https://linkedin.com/in/quan-hoang-b522a91a3" target="_blank" rel="noopener noreferrer">linkedin.com/in/quan-hoang-b522a91a3</a></div>
          </div>
        </header>

        {/* Profile Summary */}
        <section className="cv-section">
          <h2 className="cv-section-title">Professional Summary</h2>
          <p className="cv-summary">
            With over 2 years of experience in system development, I specialize in building backend solutions for Distributor Management Systems (DMS) and Content Management Platforms (CMS). I possess a solid foundation in the PHP/Laravel framework, with the ability to design and optimize high-performance RESTful APIs serving multi-platform applications. As a dynamic developer, I constantly update new technologies and apply AI to optimize workflows. I aim to build systems with sustainable, scalable architecture, and I am ready to collaborate closely in Agile/Scrum environments to deliver tangible value for business growth.
          </p>
        </section>

        {/* Work Experience */}
        <section className="cv-section">
          <h2 className="cv-section-title">Work Experience</h2>
          <div className="cv-timeline">
            <div className="cv-item">
              <div className="cv-item-header">
                <div>
                  <span className="cv-item-title">Back-end Developer (PHP)</span>
                  <span className="cv-item-org">| Tien Phong CDS JSC</span>
                </div>
                <span className="cv-item-date">02/2024 - 03/2026</span>
              </div>
              
              <div className="cv-sub-section-title">Development & Technical Deployment</div>
              <ul className="cv-item-bullets">
                <li><strong>API Development & Optimization</strong>: Designed and developed high-performance, easily maintainable RESTful API systems using PHP/Laravel to integrate with mobile and frontend applications.</li>
                <li><strong>Database Administration</strong>: Built and managed Database Migrations and strict validation logic to ensure schema consistency, minimizing data-related issues during deployments.</li>
                <li><strong>Production Operations</strong>: Directly resolved critical technical incidents on production environments to ensure system stability and continuous operation.</li>
              </ul>

              <div className="cv-sub-section-title">Business Logic Processing (DMS & Ecommerce)</div>
              <ul className="cv-item-bullets">
                <li><strong>Core DMS Logic</strong>: Implemented core logic for Distributor Management Systems (DMS), including complex multi-level commission algorithms and MLM hierarchical structures.</li>
                <li><strong>Finance & Promotions</strong>: Programmed tax calculations and order promotion distributions, handling complex discount rules and pricing consistency.</li>
                <li><strong>Third-party Integration</strong>: Connected payment gateways and logistics providers, managing order flows, transactions, and automated external syncs.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="cv-section">
          <h2 className="cv-section-title">Featured Projects</h2>
          <div className="cv-timeline">
            {/* SmartShop */}
            <div className="cv-item">
              <div className="cv-item-header">
                <div>
                  <span className="cv-item-title">SmartShop Marketplace Backend</span>
                  <span className="cv-item-org">| B2C Multi-vendor Platform</span>
                </div>
                <span className="cv-item-date">10/2025 - 03/2026</span>
              </div>
              <ul className="cv-item-bullets">
                <li>Designed the core marketplace architecture allowing multi-store registration, shop management, and product cataloging.</li>
                <li>Built checkout and shopping workflows for retail consumers, handling real-time order status updates.</li>
                <li>Integrated online payment gateways and shipping/logistics carriers with automated tracking synchronization.</li>
                <li>Optimized relational database schemas in MySQL to process large query volumes from multiple concurrent buyers and vendors.</li>
                <li>Enforced Security by Design, encrypted sensitive data, and implemented Role-Based Access Control (Admin, Shop, Buyer).</li>
                <li><strong>Technologies</strong>: PHP (Laravel), RESTful API, MySQL, Redis, Gitflow, Agile/Scrum.</li>
              </ul>
            </div>

            {/* AI Code */}
            <div className="cv-item" style={{ marginTop: "10px" }}>
              <div className="cv-item-header">
                <div>
                  <span className="cv-item-title">AI Code Content Automation</span>
                  <span className="cv-item-org">| AI & n8n Systems</span>
                </div>
                <span className="cv-item-date">06/2025 - 03/2026</span>
              </div>
              <ul className="cv-item-bullets">
                <li>Designed a Hybrid API architecture combining GraphQL (for complex sales metrics) and RESTful APIs (for standard resource services).</li>
                <li>Integrated OpenAI APIs and automated workflows through n8n for multi-platform marketing content generation and delivery.</li>
                <li>Leveraged Redis queues to handle asynchronous AI content processing and platform data synchronization.</li>
                <li><strong>Technologies</strong>: PHP (Laravel), GraphQL, RESTful API, n8n, OpenAI API, Redis, Gitflow.</li>
              </ul>
            </div>

            {/* Bao Duy PCCC */}
            <div className="cv-item" style={{ marginTop: "10px" }}>
              <div className="cv-item-header">
                <div>
                  <span className="cv-item-title">Bao Duy PCCC E-commerce</span>
                  <span className="cv-item-org">| Fire Safety Distribution</span>
                </div>
                <span className="cv-item-date">02/2024 - 04/2025</span>
              </div>
              <ul className="cv-item-bullets">
                <li>Developed high-performance RESTful APIs synchronizing data across Flutter mobile applications and Next.js web clients.</li>
                <li>Engineered MLM multi-level dealer commission modules and structured sales promotion algorithms.</li>
                <li><strong>Technologies</strong>: PHP (Laravel), MySQL, Caching (Redis), Postman, Gitflow.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education & Skills */}
        <div className="cv-grid-2">
          {/* Education */}
          <section className="cv-section">
            <h2 className="cv-section-title">Education</h2>
            <div className="cv-item">
              <div className="cv-item-header" style={{ marginBottom: "2px" }}>
                <span className="cv-item-title">FPT Polytechnic</span>
                <span className="cv-item-date">08/2022 - 12/2024</span>
              </div>
              <div style={{ fontSize: "0.92rem", fontWeight: "600", color: "#4a5568" }}>Software Developer</div>
              <div style={{ fontSize: "0.88rem", color: "var(--cv-text-light)", marginTop: "2px" }}>GPA: 3.5 / 4.0</div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="cv-section">
            <h2 className="cv-section-title">Technical Skills</h2>
            <div className="cv-skills-group">
              <div className="cv-skills-title">Languages & Frameworks</div>
              <div className="cv-skills-list">PHP (Laravel / Lumen), Python (Django)</div>
            </div>
            <div className="cv-skills-group">
              <div className="cv-skills-title">API & System Architecture</div>
              <div className="cv-skills-list">RESTful, GraphQL, Hybrid API design, RBAC, Caching (Redis)</div>
            </div>
            <div className="cv-skills-group">
              <div className="cv-skills-title">Automation & Caching</div>
              <div className="cv-skills-list">n8n workflows, RabbitMQ, OpenAI API integration</div>
            </div>
            <div className="cv-skills-group">
              <div className="cv-skills-title">Database & Tools</div>
              <div className="cv-skills-list">MySQL (Design & Query Optimization), Gitflow, Jira, Postman</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
