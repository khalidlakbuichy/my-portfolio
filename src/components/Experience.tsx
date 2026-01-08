import styles from "./Experience.module.css";

const workExperience = [
  {
    period: "Present",
    title: "Freelance AI & Software Engineer",
    company: "Self-Employed / Remote",
    description: [
      "Specialized in building Autonomous AI Agents and RAG Systems to automate complex workflows using Python, LLMs, and cutting-edge technologies.",
      "Developed high-performance system utilities in C/C++, optimizing for memory management and low-level process execution.",
      "Building production-ready AI solutions with focus on scalability and performance."
    ]
  },
  {
    period: "May 2023 - July 2023",
    title: "Full Stack Developer",
    company: "Smart Influencer · Marrakech, Morocco",
    description: [
      "Developed full-stack features for a web application using Laravel, Bootstrap and JavaScript.",
      "Contributed to the overall product development and user experience."
    ]
  }
];

const education = [
  {
    period: "Oct 2023 - Present",
    title: "IT Architect Certification Student",
    institution: "1337 Coding School · Ben Guerir, Morocco",
    description: [
      "Building a strong foundation in programming while learning cutting-edge technologies.",
      "Gaining hands-on experience through project-based learning.",
      "Part of the 42 Network - peer-to-peer learning methodology."
    ]
  },
  {
    period: "Sep 2021 - June 2023",
    title: "Associate Degree in Technology (Web Development)",
    institution: "BTS Mohammed VI · Marrakech, Morocco",
    description: [
      "Achieved the highest nationwide grade in the BTS program.",
      "Demonstrated exceptional dedication and academic excellence."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className={`section ${styles.experience}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">My Journey</span>
          <h2 className="section-title">
            Work Experience & <span className="gradient-text">Education</span>
          </h2>
        </div>

        <div className={styles.grid}>
          {/* Experience Column */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
              </svg>
              Work Experience
            </h3>
            <div className={styles.timeline}>
              {workExperience.map((item, index) => (
                <div key={index} className={styles.timelineItem}>
                  <div className={styles.timelineDot}></div>
                  <div className={styles.timelineContent}>
                    <span className={styles.period}>{item.period}</span>
                    <h4 className={styles.itemTitle}>{item.title}</h4>
                    <span className={styles.company}>{item.company}</span>
                    <div className={styles.descList}>
                      {item.description.map((desc, i) => (
                        <p key={i} className={styles.desc}>{desc}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
              Education
            </h3>
            <div className={styles.timeline}>
              {education.map((item, index) => (
                <div key={index} className={styles.timelineItem}>
                  <div className={styles.timelineDot}></div>
                  <div className={styles.timelineContent}>
                    <span className={styles.period}>{item.period}</span>
                    <h4 className={styles.itemTitle}>{item.title}</h4>
                    <span className={styles.company}>{item.institution}</span>
                    <div className={styles.descList}>
                      {item.description.map((desc, i) => (
                        <p key={i} className={styles.desc}>{desc}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
