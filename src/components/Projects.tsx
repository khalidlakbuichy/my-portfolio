"use client";

import { useState } from "react";
import styles from "./Projects.module.css";

type ProjectCategory = "ai" | "lowlevel";

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  highlights: string[];
  github?: string;
}

// Custom icons for each project
const projectIcons: Record<string, JSX.Element> = {
  // AI Projects
  "SQL-Genie": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  "Second Brain": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
      <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
      <line x1="12" y1="19" x2="12" y2="23"/>
      <line x1="8" y1="23" x2="16" y2="23"/>
    </svg>
  ),
  "AuthorAI": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      <line x1="8" y1="6" x2="16" y2="6"/>
      <line x1="8" y1="10" x2="16" y2="10"/>
      <line x1="8" y1="14" x2="12" y2="14"/>
    </svg>
  ),
  // Low Level Projects
  "blaSH": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="4 17 10 11 4 5"/>
      <line x1="12" y1="19" x2="20" y2="19"/>
    </svg>
  ),
  "Wireframe FDF": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
      <path d="M2 17l10 5 10-5"/>
      <path d="M2 12l10 5 10-5"/>
    </svg>
  ),
  "Wolfenstein 3D": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="22" y1="12" x2="18" y2="12"/>
      <line x1="6" y1="12" x2="2" y2="12"/>
      <line x1="12" y1="6" x2="12" y2="2"/>
      <line x1="12" y1="22" x2="12" y2="18"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  ),
};

const aiProjects: Project[] = [
  {
    title: "SQL-Genie",
    subtitle: "Autonomous Data Analyst Agent",
    description: "A self-healing Text-to-SQL agent that autonomously detects and fixes query errors. Features a dynamic visualization system that automatically selects and renders optimal charts.",
    tags: ["Python", "LangChain", "OpenAI", "Plotly"],
    highlights: [
      "Self-healing query correction",
      "Dynamic chart selection",
      "Natural language to SQL"
    ],
    github: "https://github.com/khalidlakbuichy/sql-genie"
  },
  {
    title: "Second Brain",
    subtitle: "Voice Automation Bot",
    description: "A voice-driven agent using Whisper that automates Google Calendar and Task entry from audio. Achieved <200ms latency with an asynchronous pipeline for concurrent processing.",
    tags: ["Python", "Whisper", "GPT-4o", "Google Cloud"],
    highlights: [
      "<200ms latency",
      "Voice-to-action automation",
      "Real-time transcription"
    ],
    github: "https://github.com/khalidlakbuichy/voice-memo-brain"
  },
  {
    title: "AuthorAI",
    subtitle: "RAG Document Assistant",
    description: "A RAG system using ChromaDB for semantic search across large PDF datasets. Implements conversational memory to maintain context in multi-turn queries.",
    tags: ["Python", "LangChain", "ChromaDB", "Streamlit"],
    highlights: [
      "Semantic PDF search",
      "Conversational memory",
      "Context-aware responses"
    ],
    github: "https://github.com/khalidlakbuichy/author-ai"
  }
];

const lowLevelProjects: Project[] = [
  {
    title: "blaSH",
    subtitle: "Custom Unix Shell",
    description: "A custom Unix shell implementation written in C. Mimics core Bash functionality including process management (fork, execve), pipes, redirections, and signal handling.",
    tags: ["C", "Unix", "Process Management", "Systems Programming"],
    highlights: [
      "Fork/Execve execution",
      "Pipe & redirection support",
      "Signal handling"
    ],
    github: "https://github.com/khalidlakbuichy/blaSH"
  },
  {
    title: "Wireframe FDF",
    subtitle: "3D Graphics Engine",
    description: "Create a 3D wireframe representation of a landscape using altitude data from a file. Implements isometric projection and real-time rendering with custom graphics library.",
    tags: ["C", "Graphics", "Linear Algebra", "MiniLibX"],
    highlights: [
      "3D wireframe rendering",
      "Isometric projection",
      "Altitude-based coloring"
    ],
    github: "https://github.com/khalidlakbuichy/wireframe_fdf"
  },
  {
    title: "Wolfenstein 3D",
    subtitle: "Raycasting Game Engine",
    description: "Inspired by the legendary 90's game. Implements raycasting algorithm to create a pseudo-3D first-person perspective from a 2D map representation.",
    tags: ["C", "Raycasting", "Game Engine", "MiniLibX"],
    highlights: [
      "Raycasting renderer",
      "Textured walls",
      "Player movement & collision"
    ],
    github: "https://github.com/khalidlakbuichy/wolfenstein_3D"
  }
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState<ProjectCategory>("ai");

  const projects = activeTab === "ai" ? aiProjects : lowLevelProjects;

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Featured Work</span>
          <h2 className="section-title">
            Empowering Industries with<br />
            <span className="gradient-text">Intelligent Automation</span>
          </h2>
          <p className="section-subtitle">
            Explore my latest projects that push the boundaries of automation
          </p>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === "ai" ? styles.tabActive : ""}`}
            onClick={() => setActiveTab("ai")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/>
              <path d="M12 12v8"/>
              <path d="M8 16h8"/>
              <circle cx="12" cy="6" r="1"/>
            </svg>
            AI Projects
          </button>
          <button
            className={`${styles.tab} ${activeTab === "lowlevel" ? styles.tabActive : ""}`}
            onClick={() => setActiveTab("lowlevel")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="12" y1="17" x2="12" y2="21"/>
            </svg>
            Low Level Projects
          </button>
        </div>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <article key={`${activeTab}-${index}`} className={`card ${styles.projectCard}`}>
              <div className={styles.projectHeader}>
                <div className={styles.projectIcon}>
                  {projectIcons[project.title]}
                </div>
                <span className={styles.projectSubtitle}>{project.subtitle}</span>
              </div>

              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.description}</p>

              <ul className={styles.highlights}>
                {project.highlights.map((highlight, hIndex) => (
                  <li key={hIndex} className={styles.highlight}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {highlight}
                  </li>
                ))}
              </ul>

              <div className={styles.tags}>
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} className="tag">{tag}</span>
                ))}
              </div>

              {project.github && (
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.githubLink}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View on GitHub
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
