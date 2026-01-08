"use client";

import { useState, useEffect } from "react";
import styles from "./Hero.module.css";
import Image from "next/image";

const stats = [
  { value: 4, suffix: "+", label: "Years Experience" },
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 3, suffix: "", label: "AI Agents Built" },
];

const typingTexts = ["Autonomous AI", "Intelligent Agents", "RAG Systems"];

// Animated counter component
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return <>{count}{suffix}</>;
}

export default function Hero() {
  const [typingIndex, setTypingIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = typingTexts[typingIndex];
    
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentText.length) {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setTypingIndex((prev) => (prev + 1) % typingTexts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, typingIndex]);

  return (
    <section className={styles.hero}>
      {/* Animated particles background */}
      <div className={styles.particles}>
        {[...Array(20)].map((_, i) => (
          <div key={i} className={styles.particle} style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${15 + Math.random() * 10}s`
          }} />
        ))}
      </div>

      {/* Neural network lines */}
      <div className={styles.neuralNetwork}>
        <svg className={styles.neuralSvg} viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(0, 212, 255, 0.1)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.2)" />
              <stop offset="100%" stopColor="rgba(0, 212, 255, 0.1)" />
            </linearGradient>
          </defs>
          <path d="M0,50 Q25,30 50,50 T100,50" stroke="url(#lineGradient)" strokeWidth="0.2" fill="none" className={styles.neuralPath} />
          <path d="M0,30 Q35,60 70,30 T100,30" stroke="url(#lineGradient)" strokeWidth="0.15" fill="none" className={styles.neuralPath} />
          <path d="M0,70 Q40,40 60,70 T100,70" stroke="url(#lineGradient)" strokeWidth="0.15" fill="none" className={styles.neuralPath} />
        </svg>
      </div>

      <div className={`container ${styles.container}`}>
        <div className={styles.content}>
          <span className="section-label">AI & Robotics Engineering</span>
          
          <h1 className={styles.title}>
            Building the Future with{" "}
            <span className={styles.typingContainer}>
              <span className="gradient-text">{displayText}</span>
              <span className={styles.cursor}>|</span>
            </span>
            {" "}Systems
          </h1>
          
          <p className={styles.subtitle}>
            AI Engineer specializing in Autonomous Agents & RAG. Leveraging 4+ years 
            of Systems Engineering experience to build scalable, high-performance 
            AI solutions that are production-ready.
          </p>
          
          <div className={styles.cta}>
            <a href="#contact" className="btn btn-primary">
              <span>Get in Touch</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#projects" className="btn btn-secondary">
              View Projects
            </a>
          </div>

          <div className={styles.stats}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.stat}>
                <span className={styles.statValue}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.robotContainer}>
            {/* Orbiting elements */}
            <div className={styles.orbit}>
              <div className={styles.orbitItem} style={{ animationDelay: "0s" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                </svg>
              </div>
              <div className={styles.orbitItem} style={{ animationDelay: "2s" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/>
                  <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                </svg>
              </div>
              <div className={styles.orbitItem} style={{ animationDelay: "4s" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="4 17 10 11 4 5"/>
                  <line x1="12" y1="19" x2="20" y2="19"/>
                </svg>
              </div>
            </div>

            <div className={styles.imageWrapper}>
              <Image 
                src="/klakbuic.png" 
                alt="Hero" 
                width={500} 
                height={500}
                className={styles.robot}
                priority
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>
            <div className={styles.visualGlow}></div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span>Scroll to explore</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
