import styles from "./About.module.css";

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    title: "Autonomous Agents",
    description: "Building self-healing AI agents that autonomously detect issues, correct errors, and optimize workflows without human intervention."
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
      </svg>
    ),
    title: "RAG Systems",
    description: "Implementing Retrieval-Augmented Generation for semantic search with minimal hallucination and context-aware responses."
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: "Production-Ready",
    description: "Optimizing AI systems for low latency, high throughput, and reliability in demanding production environments."
  }
];

const keyMetrics = [
  { value: "<200ms", label: "Average Latency" },
  { value: "99.5%", label: "Uptime SLA" },
  { value: "50K+", label: "API Calls/Day" }
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">About Me</span>
          <h2 className="section-title">
            Innovating the Future with<br />
            <span className="gradient-text">Intelligent Automation</span>
          </h2>
          <p className="section-subtitle">
            I bridge the gap between traditional systems engineering and cutting-edge 
            AI, creating solutions that are both powerful and reliable.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} className={`card ${styles.featureCard}`}>
              <div className={styles.iconWrapper}>
                <div className={styles.iconGlow}></div>
                <span className={styles.icon}>{feature.icon}</span>
              </div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDesc}>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.metricsSection}>
          <div className={styles.metricsHeader}>
            <h3 className={styles.metricsTitle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
              Production Performance
            </h3>
          </div>
          <div className={styles.metrics}>
            {keyMetrics.map((metric, index) => (
              <div key={index} className={styles.metric}>
                <span className={styles.metricValue}>{metric.value}</span>
                <span className={styles.metricLabel}>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.highlights}>
          <div className={styles.highlight}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span>LangChain & OpenAI Expert</span>
          </div>
          <div className={styles.highlight}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span>Systems Engineering Background</span>
          </div>
          <div className={styles.highlight}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <span>Full-Stack AI Solutions</span>
          </div>
        </div>
      </div>
    </section>
  );
}
