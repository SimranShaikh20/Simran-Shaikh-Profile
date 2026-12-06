import React from 'react';
import { Achievement } from './types';
import {
  Code, Bot, Terminal, Database, Cloud, Zap, Search,
  Cpu, Globe, Github, Linkedin, Twitter
} from 'lucide-react';

// NOTE: Project cards live in components/Projects.tsx (single source of truth).

export const EXPERIENCES = [
  {
    id: 1,
    role: "AI/ML Engineer",
    company: "Atlas Copco Group",
    period: "Jan 2026 - Present",
    location: "On-site (Pune)",
    points: [
      "Architected and shipped a production agentic classification system for trade compliance using a multi-agent Supervisor Agent over BM25 retrieval, Azure OpenAI, and a Neo4j knowledge graph for GRI disambiguation",
      "Designed a Python tool-calling agent with OAuth 2.0 authentication, orchestrating 10+ internal REST APIs to replace a 15-step manual workflow and cut onboarding time by 80%",
      "Owned an industrial defect-detection pipeline end-to-end using PyTorch (ResNet transfer learning, autoencoders) and Azure, achieving 80% accuracy to replace manual line inspection",
      "Engineered SQL-backed image data pipelines on Azure over 10,000+ samples, expanding training data 3x and lifting model accuracy by 15%"
    ]
  },
  {
    id: 2,
    role: "Web Scraping & AI Automation Intern",
    company: "Keshav Encon",
    period: "Jun 2024 - Feb 2025",
    location: "Remote",
    points: [
      "Designed and built 5+ production scraping pipelines using Scrapy, BeautifulSoup, Pandas, and PostgreSQL, processing 100,000+ records into structured datasets",
      "Implemented custom retry middleware for fault-tolerant data collection, containerized workflows with Docker, and scheduled CI/CD pipelines to cut manual effort by 60%"
    ]
  },
  {
    id: 3,
    role: "Open Source Contributor (Top 5% globally)",
    company: "GirlScript Summer of Code (GSSoC Extended)",
    period: "Oct 2024 - Nov 2024",
    location: "Remote",
    points: [
      "Contributed code to improve machine learning modules and data pipelines in open repositories, collaborating via Git and reviewing pull requests",
      "Ranked in the top 5% of over 7,000 contributors, demonstrating strong software engineering and collaboration skills with continuous engagement"
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'a1', title: 'Global Agent Hackathon — 1st Place', provider: 'Global AI community' },
  { id: 'a2', title: 'Agentic Postgres Challenge — 1st Place', provider: 'TigerDB & DEV' },
  { id: 'a3', title: 'Bhashathon (IIT Bombay) — 2nd Place', provider: 'IIT Bombay' },
  { id: 'a4', title: 'Casting Defect Detection Dataset (12-Class)', provider: 'Kaggle · CC BY-SA 4.0 · 1.6K+ views · 220+ downloads' },
  { id: 'a5', title: 'GTU Gen AI Academy Certification', provider: 'Google Cloud' },
  { id: 'a6', title: 'Claude 101 & AI Fluency', provider: 'Anthropic' },
  { id: 'a7', title: 'Diploma in Computer Engineering — University Rank 1', provider: 'Shri K.J. Polytechnic · GPA 9.88' },
  { id: 'a8', title: 'ACPC (Gujarat) State Rank: 7th', provider: 'GTU Affiliated' },
  { id: 'a9', title: 'Postman API Expert', provider: 'Postman' }
];

export const SKILL_CATEGORIES = [
  {
    name: 'Generative AI & Agents',
    icon: <Bot className="w-5 h-5 text-blue-400" />,
    skills: ['LangChain', 'LangGraph', 'MCP', 'Multi-Agent Orchestration', 'Tool Calling', 'Prompt Engineering', 'Guardrails']
  },
  {
    name: 'Retrieval & Knowledge',
    icon: <Database className="w-5 h-5 text-emerald-400" />,
    skills: ['RAG', 'Embeddings', 'Semantic Search', 'BM25', 'Qdrant', 'ChromaDB', 'Pinecone', 'Neo4j', 'Knowledge Graphs', 'Retrieval Evaluation']
  },
  {
    name: 'Languages & LLM APIs',
    icon: <Terminal className="w-5 h-5 text-purple-400" />,
    skills: ['Python', 'SQL', 'JavaScript/TypeScript', 'OpenAI', 'Azure OpenAI', 'Anthropic Claude', 'Groq', 'REST', 'OAuth 2.0']
  },
  {
    name: 'Backend, MLOps & Observability',
    icon: <Cloud className="w-5 h-5 text-sky-400" />,
    skills: ['FastAPI', 'Docker', 'Streamlit', 'MLflow', 'CI/CD', 'GitHub Actions', 'Azure', 'Google Cloud', 'PostgreSQL', 'Langfuse', 'LangSmith']
  },
  {
    name: 'Machine Learning & Vision',
    icon: <Cpu className="w-5 h-5 text-fuchsia-400" />,
    skills: ['PyTorch', 'CNNs', 'ResNet', 'Transfer Learning', 'Autoencoders', 'XGBoost', 'Feature Engineering', 'Model Evaluation', 'OpenCV']
  },
  {
    name: 'Data & Scraping',
    icon: <Search className="w-5 h-5 text-cyan-400" />,
    skills: ['Scrapy', 'BeautifulSoup', 'Pandas', 'NumPy', 'Data Pipelines']
  },
  {
    name: 'Web & Automation',
    icon: <Globe className="w-5 h-5 text-indigo-400" />,
    skills: ['React.js', 'Tailwind CSS', 'Vite', 'n8n', 'Zapier']
  }
];

export const SOCIAL_LINKS = [
  { name: 'GitHub', url: 'https://github.com/SimranShaikh20', icon: <Github /> },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/simran-shaikh-39207a23b', icon: <Linkedin /> },
  { name: 'Twitter', url: 'https://twitter.com/Simran_Shk', icon: <Twitter /> },
  { name: 'Dev.to', url: 'https://dev.to/simranshaikh20_50', icon: <Code /> }
];