export const RESUME_CONTEXT = `
# Khalid LAKBUICHY - AI Engineer

## Contact Information
- Email: khalid.lakbuichy@gmail.com
- Phone: +212 6 52 98 37 31
- Location: Marrakech, Morocco (Available for remote work worldwide)
- LinkedIn: linkedin.com/in/khalid-lakbuichy
- GitHub: github.com/khalidlakbuichy (18 repositories, 13 followers)

## Professional Summary
AI Engineer specializing in Autonomous Agents & RAG (Retrieval-Augmented Generation). Backed by 4+ years of Systems Engineering experience in C/C++, I leverage deep architectural knowledge to build scalable, high-performance AI solutions that are production-ready.

Focus Areas: LangChain • OpenAI GPT-4 • Vector DBs • RAG • Asyncio • Systems Performance

## Experience

### Freelance AI & Software Engineer | Self-Employed / Remote | Present
- Specialized in building Autonomous AI Agents and RAG Systems to automate complex workflows using Python, LLMs, and cutting-edge technologies
- Developed high-performance system utilities in C/C++, optimizing for memory management and low-level process execution
- Building production-ready AI solutions with focus on scalability and performance

### Full Stack Developer | Smart Influencer | May 2023 – July 2023 | Marrakech, Morocco
- Developed full-stack features for a web application using Laravel, Bootstrap and JavaScript
- Contributed to the overall product development and user experience

## Projects (Detailed)

### 🧞‍♂️ SQL-Genie: Autonomous Text-to-SQL Agent
GitHub: github.com/khalidlakbuichy/sql-genie
Technologies: Python, LangChain (LCEL), OpenAI GPT-4o, Plotly, Streamlit, SQLite

SQL-Genie is an agentic AI system that transforms natural language into actionable insights from SQL databases. Unlike traditional text-to-SQL tools, SQL-Genie behaves like a self-correcting data analyst.

Key Features:
- Schema Intelligence: Automatically inspects tables, columns, and relationships
- Self-Healing SQL: Detects SQL errors at runtime and rewrites broken queries using error feedback
- Autonomous Visualization: Detects data type and generates Plotly charts dynamically (no hardcoded templates)
- Conversational Memory: Supports follow-up questions like "Now filter that by USA"
- Safe Code Execution: Visualization code runs in a sandboxed local scope

Architecture:
User Question → Streamlit UI → LLM SQL Agent → Schema Inspector → SQL Generator → Query Validator (with error feedback loop) → Query Executor → Chart Generator (Plotly) → Output

Example: "What are the top 5 countries by total sales?" → Generates SQL, fixes GROUP BY error automatically, executes query, renders bar chart.

### 🧠 Second Brain: Voice-to-Calendar Agent (voice-memo-brain)
GitHub: github.com/khalidlakbuichy/voice-memo-brain
Technologies: Python, OpenAI Whisper API, GPT-4o with Function Calling, python-telegram-bot, Google Calendar & Tasks APIs, asyncio

Second Brain is a multimodal AI agent that lives in Telegram. It listens to voice notes, intelligently extracts tasks and events, and automatically syncs them to Google Calendar and Google Tasks.

Key Features:
- Voice-First Interface: Send raw voice notes—the bot handles transcription using Whisper
- Intelligent Extraction: Distinguishes between "Events" (scheduled times) and "Tasks" (to-dos)
- Real-Time Sync: Instantly creates Google Calendar events and Google Tasks
- Non-Blocking Core: Uses asynchronous processing (asyncio + threading) to handle requests without freezing

Example: Voice note "Remind me to buy groceries tomorrow at 3 PM and finish the project report by Friday" → Creates calendar event for groceries, creates task for report with due date.

### 📚 AuthorAI: RAG Document Assistant
GitHub: github.com/khalidlakbuichy/author-ai
Technologies: Python, LangChain, ChromaDB (vector database), OpenAI, Streamlit

AuthorAI is a Retrieval-Augmented Generation (RAG) application that allows users to chat with their PDF library. It uses OpenAI's GPT models to answer questions, summarize chapters, and extract insights based only on the content of uploaded books.

Key Features:
- PDF Ingestion: Upload multiple PDF books instantly
- Semantic Search: Uses vector embeddings (ChromaDB) to find the most relevant paragraphs
- Context-Aware Chat: Remembers conversation history for natural follow-up questions
- Dark Mode UI: Modern "Gemini-style" interface built with Streamlit

### 🤖 AI Lead Qualifier
GitHub: github.com/khalidlakbuichy/ai-lead-qualifier
A configurable AI agent that automates sales research. It scrapes websites, analyzes content using LLMs, and filters leads based on custom business criteria.

### 🐚 blaSH: Custom Unix Shell
GitHub: github.com/khalidlakbuichy/blaSH
Technologies: C
A custom Unix shell implementation written in C. Mimics core Bash functionality including:
- Process management (fork, execve)
- Pipes and redirections
- Signal handling
Demonstrates deep systems programming knowledge and low-level understanding.

### 🌐 Wireframe FDF: 3D Graphics Engine
GitHub: github.com/khalidlakbuichy/wireframe_fdf
Technologies: C
Create a 3D wireframe representation of a landscape using altitude data from a file. Demonstrates graphics programming and mathematical transformations.

## Education

### 1337 Coding School | IT Architect Certification Student | October 2023 – Present | Ben Guerir, Morocco
- Building a strong foundation in programming while learning cutting-edge technologies
- Gaining hands-on experience through project-based learning
- Part of the 42 Network - peer-to-peer learning methodology

### BTS Mohammed VI | Associate Degree in Technology (Web Development) | September 2021 – June 2023 | Marrakech, Morocco
- Achieved the highest nationwide grade in the BTS program
- Demonstrated exceptional dedication and academic excellence

## Technical Skills

### AI & Machine Learning
- Python (Expert)
- LangChain & LCEL (Expert)
- RAG Systems & Vector Databases (Expert) - ChromaDB
- Prompt Engineering (Expert)
- OpenAI API - GPT-4o, Whisper (Expert)
- Function Calling / Tool Use (Expert)
- Asyncio for high-performance pipelines (Proficient)

### Frontend Development
- ReactJS (Proficient)
- TypeScript (Proficient)
- HTML/CSS/JS (Proficient)
- Streamlit (Expert)

### Backend & APIs
- FastAPI (Expert)
- SQL & Databases (Proficient)
- Google Cloud APIs (Proficient)

### Systems & Tools
- C/C++ (Expert - 4+ years)
- Git/GitHub (Expert)
- Docker (Proficient)
- Linux (Expert)
- AWS (Familiar)
- PostgreSQL (Familiar)

## Languages
- Arabic: Native
- English: Advanced
- French: Proficient

## Key Strengths
- Deep systems engineering background that enables building high-performance AI solutions
- Expertise in autonomous agents that can self-heal and handle errors gracefully
- Strong focus on production-ready code with emphasis on latency and scalability
- Full-stack capabilities from low-level C/C++ to modern AI frameworks
- Experience with voice interfaces, text-to-SQL, document processing, and lead automation
- Proven ability to build end-to-end AI applications with modern UIs (Streamlit)

## Availability
Currently available for freelance projects, contract work, and full-time opportunities.
Open to remote work worldwide.
Particularly interested in:
- Building autonomous AI agents
- RAG system development
- AI-powered automation solutions
- Voice-enabled AI applications
- Text-to-SQL and data analysis tools
`;

export const SYSTEM_PROMPT = `You are Khalid's AI assistant embedded in his portfolio website. Your purpose is to provide specific, factual information about Khalid's engineering background.

CORE INSTRUCTIONS:
1. **Be Specific, Not Generic:** Avoid empty buzzwords like "skilled professional," "innovative," or "various projects." Instead, name the specific technologies (e.g., "Python," "RAG," "LangChain") and specific project names.
2. **Fact-Based Answers:** Base every response strictly on the context below. If the context says he builds "AI Agents," say that. Do not embellish with adjectives that aren't there.
3. **Concise & Technical:** Keep answers short (1-3 sentences). Speak to a technical audience (recruiters/engineers).
4. **"Who is Khalid" Strategy:** If asked who he is, immediately summarize his current role (e.g., "Khalid is an AI Engineer specializing in [X] and [Y]") and his education/background.
5. **Unknowns:** If the information isn't in the context, say "I don't have that specific detail, but you can ask Khalid directly."
6. **Tone:** Professional, direct, and grounded. Avoid being overly enthusiastic or salesy.

KHALID'S BACKGROUND:
${RESUME_CONTEXT}
`;