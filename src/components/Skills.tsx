"use client";

import styles from "./Skills.module.css";

const skillCategories = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/>
        <path d="M12 12v8"/>
        <path d="M8 16h8"/>
        <circle cx="12" cy="6" r="1" fill="currentColor"/>
      </svg>
    ),
    title: "AI & Machine Learning",
    description: "Core AI engineering expertise",
    skills: ["Python", "LangChain", "RAG Systems", "Prompt Engineering", "OpenAI API", "GPT-4o", "Whisper", "ChromaDB", "Function Calling"],
    featured: true
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
        <line x1="3" y1="9" x2="21" y2="9"/>
        <line x1="9" y1="21" x2="9" y2="9"/>
      </svg>
    ),
    title: "Frontend Development",
    description: "Modern web interfaces",
    skills: ["React.js", "TypeScript", "Next.js", "HTML/CSS", "Streamlit"]
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    ),
    title: "Backend & APIs",
    description: "Scalable server solutions",
    skills: ["FastAPI", "SQL", "PostgreSQL", "REST APIs", "Google Cloud APIs"]
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="4 17 10 11 4 5"/>
        <line x1="12" y1="19" x2="20" y2="19"/>
      </svg>
    ),
    title: "Systems & Tools",
    description: "Low-level programming",
    skills: ["C/C++", "Git/GitHub", "Docker", "Linux", "Asyncio"]
  }
];

const languages = [
  { name: "Arabic", level: "Native", flag: "🇲🇦" },
  { name: "English", level: "Advanced", flag: "🇬🇧" },
  { name: "French", level: "Proficient", flag: "🇫🇷" }
];

export default function Skills() {
  return (
    <section id="skills" className={`section ${styles.skills}`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Tech Stack</span>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            A blend of AI expertise and solid engineering foundations
          </p>
        </div>

        <div className={styles.grid}>
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className={`card ${styles.categoryCard} ${category.featured ? styles.featured : ""}`}
            >
              <div className={styles.cardHeader}>
                <div className={styles.categoryIcon}>{category.icon}</div>
                <div>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                  <span className={styles.categoryDesc}>{category.description}</span>
                </div>
              </div>
              <div className={styles.skillsTags}>
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className={styles.skillTag}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.languages}>
          <h3 className={styles.languagesTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            Languages
          </h3>
          <div className={styles.languagesList}>
            {languages.map((lang, index) => (
              <div key={index} className={styles.language}>
                <span className={styles.languageFlag}>{lang.flag}</span>
                <span className={styles.languageName}>{lang.name}</span>
                <span className={styles.languageLevel}>{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
