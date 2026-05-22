import styles from "./LogoBanner.module.css";

export default function LogoBanner() {
  const techs = [
    {
      name: "PHP",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.62 13.06c-.63 0-1.12-.39-1.42-.92-.25-.43-.37-.99-.37-1.63 0-.67.12-1.25.37-1.69.29-.53.79-.9 1.42-.9.56 0 1 .32 1.25.79.25.43.37 1.01.37 1.76 0 .74-.12 1.34-.37 1.77-.24.49-.69.82-1.25.82zM6 14.5v-5h1.5v1.5h1.5v-1.5H10v5H8.5V13H7.5v1.5H6zm11.5-.5h-1v1h-1.5v-5h3c.83 0 1.5.67 1.5 1.5S18.33 14 17.5 14zm-.5-2.5h.5c.28 0 .5-.22.5-.5s-.22-.5-.5-.5H17v1z"/>
        </svg>
      )
    },
    {
      name: "Laravel",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4 11h-3v3h-2v-3H8v-2h3V8h2v3h3v2z"/>
        </svg>
      )
    },
    {
      name: "MySQL",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"/>
        </svg>
      )
    },
    {
      name: "Redis",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.8 11.8c-.8.8-1.8 1.2-2.8 1.2s-2-.4-2.8-1.2c-1.6-1.6-1.6-4.1 0-5.7.8-.8 1.8-1.2 2.8-1.2s2 .4 2.8 1.2c.4.4.7.9.9 1.4L15 11l.3 1.2-1.2.3-.9-1.4c-.2-.5-.5-1-.9-1.4-.4-.4-.9-.6-1.5-.6s-1.1.2-1.5.6c-.8.8-.8 2.1 0 2.9s2.1.8 2.9 0l1.4 1.4c-.4.4-.9.7-1.4.9-.7.3-1.4.3-2.1 0z"/>
        </svg>
      )
    },
    {
      name: "GraphQL / APIs",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16h-2v-6h2v6zm0-8h-2V7h2v3z"/>
        </svg>
      )
    }
  ];

  return (
    <div className={styles.logoBanner}>
      <div className={`${styles.container} container`}>
        {techs.map((tech, idx) => (
          <div key={idx} className={styles.brand}>
            <span className={styles.icon}>{tech.icon}</span>
            <span className={styles.name}>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
