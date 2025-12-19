
import { Project, Skill, Experience, Certification } from './types';

export const USER_DATA = {
  name: "KRISHNA PRASAD S",
  role: "AI-POWERED FULL-STACK & SYSTEM DESIGN ENGINEER",
  email: "krishnaprasadandco12@gmail.com",
  phone: "+91 94894 01725",
  whatsapp: "+91 9345701613",
  portfolio: "https://modern-uiux-ysbp.vercel.app/",
  linkedin: "https://www.linkedin.com/in/krishna-prasad-s-59133a280/",
  github: "https://github.com/krishna-Prasad-CEO/krishna-Prasad-CEO",
  leetcode: "https://leetcode.com/u/Krishna_Prasad_S/",
  hackerrank: "https://www.hackerrank.com/profile/krishnaprasadan2",
  education: {
    college: "Government College of Engineering, Salem",
    degree: "B.E ECE (2022–2026)",
    cgpa: "8.95"
  },
  summary: "Innovative AI-powered Full-Stack & System Design Engineer with expertise in backend & frontend, System Design (LLD, HLD, OOA&D), API integrations (REST, GraphQL, Socket.IO), LLM & Agentic AI (RAG, Fine-Tuning, Hugging Face).",
  awards: [
    "Winner – IIT Bombay Geospatial Mapathon 2024",
    "Smart India Hackathon (SIH) Participant"
  ],
  experiences: [
  {
    role: "Web Development Intern",
    company: "InLighnX Global Pvt Ltd",
    period: "May 2025 – June 2025",
    type: "INTERNSHIP",
    description:
      "Built and deployed full-stack web applications using Next.js, React, Node.js, Express, Convex, Clerk, Zustand, TailwindCSS, and MongoDB. Implemented REST and GraphQL APIs, real-time features, and authentication workflows. Deployed applications on Vercel, Render, and GitHub Pages with CI-friendly workflows."
  },
  {
    role: "AI/ML Mentor",
    company: "InLighnX Global Pvt Ltd",
    period: "2025",
    type: "MENTORSHIP",
    description:
      "Mentored students and interns in AI/ML fundamentals and applied problem-solving. Guided hands-on projects involving model development, evaluation, and optimization while reviewing code, resolving technical challenges, and strengthening real-world ML understanding."
  },
  {
    role: "Content Creator Lead",
    company: "InLighnX Global Pvt Ltd",
    period: "2025",
    type: "LEADERSHIP",
    description:
      "Led technical content creation and strategy for educational resources. Designed tutorials, documentation, and learning material aligned with real-world development practices, improving learner engagement and technical clarity."
  },
  {
    role: "AI Systems Lead (SIH Theme)",
    company: "Smart India Hackathon 2024",
    period: "Aug 2024 – Dec 2024",
    type: "HACKATHON",
    description:
      "Architected the SIH PM Internship Recommender system. Engineered intelligent matching logic to map student profiles to relevant internship opportunities. Designed system workflows, data pipelines, and AI-assisted recommendation logic under competitive, time-bound constraints."
  },
  {
    role: "SIH Participant",
    company: "Smart India Hackathon",
    period: "Ongoing",
    type: "HACKATHON",
    description:
      "Actively participating in Smart India Hackathon, working on real-world problem statements. Involved in requirement analysis, system design, rapid prototyping, and solution validation with a strong focus on scalable and impactful technology solutions."
  }
] as Experience[],
  languages: ["English", "Tamil", "Telugu"]
};

export const CERTIFICATIONS: Certification[] = [
  { name: "Full Stack Development", issuer: "Meta / Coursera", date: "2024" },
  { name: "Generative AI Fundamentals", issuer: "Google Cloud", date: "2024" },
  { name: "Advanced System Design", issuer: "HackerRank", date: "2023" }
];

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "ROBY – AI TRAINER",
    category: "LLM & AGENTIC AI",
    description: "Advanced AI-powered training assistant with contextual responses using RAG. Features real-time interactions, scalable architecture, and secure authentication.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200",
    link: "https://ai-trainer-flame.vercel.app/",
    tech: ["Next.js", "Convex", "LangGraph", "Clerk", "Vapi"]
  },
  {
    id: "02",
    title: "SIH PM INTERNSHIP RECOMMENDER",
    category: "AI MATCHING SYSTEM",
    description: "Intelligent application providing personalized internship suggestions based on skills, education, and sectors. Built for Smart India Hackathon themes.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200",
    link: "https://krishna-coc-sih-pm-internship-recommender.hf.space/",
    tech: ["Python", "Gradio", "AI Matching", "Custom Logic"]
  },
  {
    id: "03",
    title: "CHATTY – REALTIME CHAT",
    category: "WEB COMMUNICATIONS",
    description: "Live messaging platform with WebSockets support. Includes media sharing and 32 customizable UI themes for a personalized experience.",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=80&w=1200",
    link: "https://intern-project-rprx.onrender.com/",
    tech: ["React", "Node.js", "MongoDB", "Socket.IO", "Zustand"]
  },
  {
    id: "04",
    title: "MASTERCLASS PLATFORM",
    category: "FULL-STACK E-LEARNING",
    description: "Udemy-style platform supporting course creation, secure Stripe payments, and real-time updates via Upstash and Webhooks.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200",
    link: "https://master-class-lgj9.vercel.app/",
    tech: ["Next.js", "Convex", "Stripe", "Clerk", "Zustand"]
  },
  {
    id: "05",
    title: "STREAK – PROGRESS TRACKER",
    category: "EDUCATION TOOL",
    description: "Achievement tracker for students and teachers to monitor daily progress with integrated feedback mechanisms.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    link: "https://streak.infy.uk",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"]
  },
  {
    id: "06",
    title: "PORTFOLIO BUILDER",
    category: "DYNAMIC UTILITY",
    description: "Automatic professional portfolio generator allowing users to manage projects and layouts in real-time through a structured CMS.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200",
    link: "#",
    tech: ["PHP", "MySQL", "AJAX", "JavaScript"]
  },
  {
    id: "07",
    title: "ACETERNITY SHOWCASE",
    category: "UI/UX ARCHITECTURE",
    description: "High-end interactive UI showcase demonstrating advanced frontend animations, smooth transitions, and modern layouts.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1200",
    link: "https://modern-uiux-ysbp.vercel.app/",
    tech: ["Next.js", "TailwindCSS", "Aceternity UI", "Framer Motion"]
  },
  {
    id: "08",
    title: "SOFTWARE DEV AGENT",
    category: "AUTONOMOUS AI",
    description: "AI agent capable of generating full-stack (MERN) solutions autonomously. Simulates an engineering team workflow.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200",
    link: "https://krishna-coc-sentimental-analysis.hf.space/",
    tech: ["Python", "CrewAI", "MERN Stack", "Hugging Face"]
  },
  {
    id: "09",
    title: "MINIME – CAREER AGENT",
    category: "PERSONALIZED AI",
    description: "Conversational Career Assistant that acts as a digital twin of my professional profile, answering queries about skills and projects.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4628c9757?auto=format&fit=crop&q=80&w=1200",
    link: "https://krishna-coc-career-conversation.hf.space/",
    tech: ["Python", "Gradio", "Hugging Face", "CrewAI"]
  }
];

export const SKILLS: Skill[] = [
  { name: "React / Next.js", icon: "⚛️", category: "Frontend" },
  { name: "TypeScript", icon: "TS", category: "Frontend" },
  { name: "Node.js", icon: "🟢", category: "Backend" },
  { name: "Python", icon: "🐍", category: "Backend" },
  { name: "LLMs / RAG", icon: "🤖", category: "AI" },
  { name: "Agentic AI", icon: "🛰️", category: "AI" },
  { name: "System Design", icon: "📐", category: "Backend" },
  { name: "AWS / Cloud", icon: "☁️", category: "DevOps" },
  { name: "Java (Core & Advanced)", icon: "☕", category: "Backend" },
  { name: "Spring Boot", icon: "🌱", category: "Backend" },
  { name: "Hibernate / JPA", icon: "🗄️", category: "Backend" },
  { name: "Machine Learning", icon: "🤖", category: "AI" },
  { name: "Deep Learning", icon: "🧠", category: "AI" }


];
