import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

// Featured = the projects on the resume (Full Stack AI focus)
const FEATURED = [
  {
    title: '🤖 HCPilot AI — AI-Powered CRM for Pharma Sales Reps',
    status: '🟢 Production Live | Actively Maintained',
    ss: '/naukri-crm.jpg',
    tech: ['React', 'Redux', 'FastAPI', 'PostgreSQL', 'LangGraph', 'Groq LLM', 'MCP', 'Docker', 'AWS'],
    points: [
      'Multi-agent LLM system (LangGraph, 7 tools) for interaction logging, retrieval and follow-up scheduling, with a 100+ case evaluation harness testing tool-routing accuracy against the live API.',
      'RAG pipeline with per-user retrieval scoping to prevent cross-user leakage and hallucinations, validated by a dedicated groundedness/refusal eval script.',
      'Rule-based priority-ranking engine scoring HCPs on recency, engagement and follow-ups, with an LLM-generated rationale layer and graceful fallback.',
      'Route optimization (greedy insertion + 2-opt) via OSRM, and a standalone MCP server exposing 6 CRM actions as JWT-authenticated tools.',
      'Deployed on AWS EC2/RDS (Docker, nginx, Let’s Encrypt) with Cloudflare Pages and GitHub Actions CI.',
    ],
    live: 'https://hcpilot-frontend.pages.dev/',
    code: 'https://github.com/Kuldip8975/HCPilot-AI',
  },
  {
    title: '🏭 FoundryOS AI — Manufacturing Intelligence & Workflow Automation Platform',
    status: '🟢 Live Demo | Completed',
    ss: '/foundryos.png',
    tech: ['React', 'Vite', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Google Gemini'],
    points: [
      'Manufacturing intelligence dashboard monitoring production KPIs, machine downtime, quality metrics and maintenance activities.',
      'AI-powered shift reporting engine that compares shift performance and generates data-grounded operational insights.',
      'Controlled AI workflow agent with allowlisted tools, role-based access, human approval and audit trails for maintenance workflows.',
      'REST APIs and database migrations with FastAPI, PostgreSQL, SQLAlchemy and Alembic, backed by automated backend tests and a production-built React frontend.',
    ],
    live: 'https://foundryos-egf.pages.dev/',
    code: 'https://github.com/Kuldip8975/foundryos-ai',
  },
  {
    title: '🔎 QNIX — Enterprise AI Research & Discovery Agent',
    status: '🟢 Production Live | Actively Maintained',
    ss: '/qnix.jpg',
    tech: ['React', 'FastAPI', 'Python', 'PostgreSQL', 'FAISS', 'RAG', 'Gemini', 'Groq', 'AWS'],
    points: [
      'Enterprise AI research agent automating research from source collection to evidence-grounded conclusions via a multi-stage pipeline.',
      'RAG with FAISS and Gemini Embedding 001 for semantic retrieval; FastAPI REST APIs (PostgreSQL, SQLAlchemy, Alembic) for source management, research jobs and workspace-level data isolation.',
      'Groq GPT-OSS-20B for evidence-based analysis, finding extraction and contradiction detection with source-cited conclusions.',
      'Deployed on AWS Elastic Beanstalk, RDS and Cloudflare Workers with production health checks, security controls and rate limiting.',
    ],
    live: 'https://f8043484.qnix.pages.dev/',
    code: 'https://github.com/Kuldip8975/Qnix',
  },
]

// Smaller list below the featured projects
const MORE = [
  {
    title: '🎓 NextPlace — Placement Management System',
    ss: '/nextplace.png',
    desc: 'Full-stack placement platform with role-based access (Students, Recruiters, TPO, Admin), OTP verification, a recruitment pipeline and real-time notifications via Socket.IO.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'JWT'],
    live: 'https://rcpitcell.pages.dev/login',
    code: 'https://github.com/mihirtathe21-ship-it/rcpitcell',
  },
  {
    title: '🌾 AgrisetAI — AI-Powered Smart Agriculture Platform',
    ss: '/mentalhealth1.jpg',
    desc: 'Equipment marketplace with CNN-based crop diagnostics, Razorpay payments, wallet analytics and real-time market prices.',
    tech: ['Flask', 'MySQL', 'TensorFlow/Keras', 'Razorpay'],
    live: 'https://shetimitra-frontend.vercel.app/',
    code: 'https://github.com/Kuldip8975/shetimitra-frontend',
  },
  {
    title: '🌍 AI-EnviroScan India (Infosys Springboard)',
    ss: '/ISL.png',
    desc: 'ML pollution-source classifier (XGBoost, Random Forest — 90% F1) with live API ingestion and Streamlit deployment.',
    tech: ['Python', 'XGBoost', 'Streamlit'],
    live: 'https://enviroscanai.streamlit.app/',
    code: 'https://github.com/EnviroScan-INF-SB/Kuldip_mahale_EnviroScan',
  },
  {
    title: '🧠 AbhyasX — Smart Learning Ecosystem',
    ss: '/mentalhealth.jpg',
    desc: 'Learning platform for engineering students with free and paid study material, auth and payments.',
    tech: ['Next.js', 'Supabase', 'Clerk', 'Razorpay'],
    live: 'https://abhyasx-9zx6.onrender.com/courses',
    code: 'https://github.com/Kuldip8975/AbhyasX',
  },
  {
    title: '🛡️ SecureX — AI-Powered Document Verification',
    ss: '/portfolio.jpg',
    desc: 'Document forgery detection and automated verification using OCR and image processing.',
    tech: ['Next.js', 'FastAPI', 'Python', 'easyOCR', 'MongoDB'],
    live: '#',
    code: 'https://github.com/Kuldip8975/Sem_Project_V',
  },
]

function badgeColors(status) {
  if (status.includes('🟡')) return { bg: 'rgba(234,179,8,0.15)', fg: '#eab308', border: 'rgba(234,179,8,0.4)' }
  if (status.includes('🔵')) return { bg: 'rgba(59,130,246,0.15)', fg: '#3b82f6', border: 'rgba(59,130,246,0.4)' }
  return { bg: 'rgba(34,197,94,0.15)', fg: '#22c55e', border: 'rgba(34,197,94,0.4)' }
}

const chip = {
  fontSize: 11,
  color: '#67e8f9',
  background: 'rgba(6,182,212,0.08)',
  border: '1px solid rgba(6,182,212,0.25)',
  padding: '2px 8px',
  borderRadius: 12,
}

function LinkButtons({ p }) {
  const hasLive = p.live && p.live !== '#'
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 10, marginTop: 'auto' }}>
      <motion.a
        href={p.code}
        target="_blank"
        rel="noreferrer"
        whileHover={{ scale: 1.08 }}
        style={{
          display: 'flex', alignItems: 'center', gap: 5,
          background: 'rgba(255,255,255,0.05)', color: '#0ea5e9',
          padding: '6px 12px', borderRadius: 8, fontSize: 13,
          border: '1px solid rgba(0,255,255,0.1)', textDecoration: 'none',
        }}
      >
        <Github size={14} /> Code
      </motion.a>
      {hasLive && (
        <motion.a
          href={p.live}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.08 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 5,
            background: 'linear-gradient(90deg, #06b6d4, #0891b2)', color: '#fff',
            padding: '6px 12px', borderRadius: 8, fontSize: 13, textDecoration: 'none',
          }}
        >
          <ExternalLink size={14} /> Live
        </motion.a>
      )}
    </div>
  )
}

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 16, padding: 'clamp(16px, 4vw, 30px)' }}>
        <h2 style={{ fontSize: 'clamp(1.6rem, 5vw, 2.2rem)', color: '#22d3ee', margin: '0 0 6px' }}>🚀 Projects</h2>
        <p style={{ color: '#9aa0a6', margin: '0 0 28px' }}>
          End-to-end AI applications — LLM agents, RAG pipelines, FastAPI backends, React frontends and cloud deployments.
        </p>

        {/* Featured */}
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))' }}>
          {FEATURED.map((p, idx) => {
            const badge = badgeColors(p.status)
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.12 }}
                viewport={{ once: true }}
                style={{
                  display: 'flex', flexDirection: 'column',
                  background: 'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                  border: '1px solid rgba(0,255,255,0.12)', borderRadius: 16, padding: 16,
                  overflow: 'hidden', boxShadow: '0 0 20px rgba(0,255,255,0.08)',
                }}
              >
                <img
                  src={p.ss}
                  alt={p.title}
                  style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 12 }}
                />
                <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div
                    style={{
                      alignSelf: 'flex-start', background: badge.bg, color: badge.fg,
                      border: `1px solid ${badge.border}`, padding: '4px 10px', borderRadius: 20,
                      fontSize: 12, fontWeight: 500, marginBottom: 8,
                    }}
                  >
                    {p.status}
                  </div>
                  <h3 style={{ fontSize: 18, color: '#0ea5e9', margin: '0 0 10px', lineHeight: 1.35 }}>{p.title}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                    {p.tech.map((t) => <span key={t} style={chip}>{t}</span>)}
                  </div>
                  <ul style={{ margin: '0 0 14px', paddingLeft: 18, color: '#bbb', fontSize: 14, lineHeight: 1.6 }}>
                    {p.points.map((pt, i) => <li key={i} style={{ marginBottom: 6 }}>{pt}</li>)}
                  </ul>
                  <LinkButtons p={p} />
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* More projects */}
        <h3 style={{ fontSize: 20, color: '#22d3ee', margin: '44px 0 16px' }}>More Projects</h3>
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))' }}>
          {MORE.map((p) => (
            <div
              key={p.title}
              style={{
                display: 'flex', flexDirection: 'column',
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12, padding: 16,
              }}
            >
              <img
                src={p.ss}
                alt={p.title}
                style={{ width: '100%', height: 170, objectFit: 'cover', borderRadius: 10, marginBottom: 12 }}
              />
              <h4 style={{ fontSize: 16, color: '#e5e5e5', margin: '0 0 6px', lineHeight: 1.35 }}>{p.title}</h4>
              <p style={{ fontSize: 13.5, color: '#aaa', margin: '0 0 10px', lineHeight: 1.55 }}>{p.desc}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
                {p.tech.map((t) => <span key={t} style={chip}>{t}</span>)}
              </div>
              <LinkButtons p={p} />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
