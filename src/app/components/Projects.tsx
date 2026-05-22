import Image from "next/image";
import styles from "./Projects.module.css";

interface ProjectItem {
  title: string;
  tech: string;
  image: string;
  desc: string;
  github: string;
}

export default function Projects() {
  const projects: ProjectItem[] = [
    {
      title: "SmartShop Marketplace Backend",
      tech: "PHP (Laravel), MySQL, Redis, REST API",
      image: "/images/project_wearltnow.png",
      desc: "A multi-vendor B2C e-commerce platform that enables multiple vendors to register and publish products. Built with high-throughput MySQL queries, structured checkout states, secure payment integrations, and compliance schemas.",
      github: "https://github.com/bwan1709"
    },
    {
      title: "AI Code Content Automation",
      tech: "PHP (Laravel), GraphQL, n8n, OpenAI API",
      image: "/images/project_devops.png",
      desc: "An AI-powered content creation and software development support system. Integrates OpenAI APIs and n8n workflows for multi-platform marketing posts, using Redis queues for reliable background task processing.",
      github: "https://github.com/bwan1709"
    },
    {
      title: "Bao Duy PCCC E-commerce",
      tech: "PHP (Laravel), MySQL, Flutter & Next.js API",
      image: "/images/project_task_api.png",
      desc: "A firefighting equipment e-commerce platform with unified APIs for Flutter mobile and Next.js web clients. Features multi-level agent commission calculations (MLM), discount campaigns, and warehouse integrations.",
      github: "https://github.com/bwan1709"
    },
    {
      title: "Fahasa Bookstore Client",
      tech: "HTML, CSS, JavaScript, JSON Server",
      image: "/images/project_fahasa.png",
      desc: "A client-side replica of the Fahasa bookstore catalog platform. Leverages JSON Server mock database endpoints to test reactive shopping cart state updates, dynamic filtering, and search functionality.",
      github: "https://github.com/bwan1709/Fahasa"
    }
  ];

  return (
    <section className={`${styles.projects} section-padding`} id="team">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-sub">My Work</span>
          <h2 className="section-title">Featured Projects.</h2>
          <p className="section-desc">
            Explore backend APIs, AI-driven automation systems, and e-commerce platforms 
            representing my work as a Back-end Developer.
          </p>
        </div>

        {/* Projects Grid */}
        <div className={styles.grid}>
          {projects.map((project, idx) => (
            <div key={idx} className={`${styles.card} glow-card`}>
              {/* Left Side: Mockup Preview */}
              <div className={styles.mockupWrapper}>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={150}
                  height={180}
                  className={styles.mockup}
                />
              </div>

              {/* Right Side: Details */}
              <div className={styles.details}>
                <div className={styles.meta}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <span className={styles.projectTech}>{project.tech}</span>
                </div>
                <p className={styles.projectDesc}>{project.desc}</p>

                {/* GitHub Button link */}
                <div className={styles.actions}>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={styles.githubLink}
                    id={`project-github-link-${idx}`}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: "6px" }}>
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                    View Source
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
