import React from "react";
import { motion } from "framer-motion";

const RESUME_PDF = "/Kuldip_Mahale_AI_Engineer_Resume.pdf";

const EXPERIENCE = [
  {
    role: "AI Intern",
    company: "Astraeus Next Gen Pvt. Ltd. (Remote)",
    date: "May 2026 – Aug 2026",
    text: "Integrated LLM-based conversational AI (OpenAI, Claude APIs) into a production security platform — prompt design, response parsing and API orchestration — and contributed to full-stack development of secure web systems.",
  },
  {
    role: "AI/ML Intern",
    company: "Infosys Springboard (Remote)",
    date: "Sept 2025 – Nov 2025",
    text: "Built an end-to-end pollution classification system (XGBoost & Random Forest, 90% F1-score) with live API ingestion and Streamlit deployment, as part of a 10-member Agile cohort.",
  },
  {
    role: "Web Developer Intern",
    company: "anAccord Web World Pvt. Ltd. (On-site)",
    date: "Jun 2023 – Aug 2023",
    text: "Developed responsive UI components with HTML5, CSS3, JavaScript and React.js, and integrated REST APIs connecting frontend modules to backend services.",
  },
];

const PROJECTS = [
  "HCPilot AI — AI-Powered CRM for Pharma Sales Reps (React, FastAPI, PostgreSQL, LangGraph, MCP, AWS)",
  "FoundryOS AI — Manufacturing Intelligence & Workflow Automation Platform (React, FastAPI, PostgreSQL, Gemini)",
  "QNIX — Enterprise AI Research & Discovery Agent (React, FastAPI, FAISS, RAG, Groq, AWS)",
];

const SKILL_GROUPS = [
  ["Generative AI & LLMs", "LLM Integration, Prompt Engineering, Anthropic Claude API, Groq, OpenAI API, Model Orchestration"],
  ["RAG & AI Agents", "RAG Pipelines, FAISS, LangGraph, Multi-Agent Systems, Tool-Calling Agents, MCP, Gemini Embedding 001"],
  ["Machine Learning", "Scikit-learn, XGBoost, Random Forest, Model Evaluation, Feature Engineering, NLP"],
  ["Programming & Frameworks", "Python (OOP), JavaScript, SQL, FastAPI, Django, React.js, Streamlit"],
  ["Backend, APIs & Databases", "REST APIs, SQLAlchemy, Alembic, PostgreSQL, MySQL, MongoDB, Supabase"],
  ["Frontend", "React.js, Redux, Vite, JavaScript, HTML5, CSS3"],
  ["Cloud & Deployment", "AWS (EC2, RDS, Elastic Beanstalk), Docker, CI/CD (GitHub Actions), Cloudflare Workers"],
  ["Tools & Platforms", "Git, GitHub, GitHub Copilot, Codex, VS Code, Pandas, NumPy, Matplotlib"],
];

const section = {
  marginTop: 32,
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  padding: "clamp(14px, 4vw, 20px) clamp(14px, 4vw, 24px)",
  background: "rgba(255,255,255,0.03)",
};
const heading = { fontSize: 20, color: "#00b4ff", margin: "0 0 12px" };
const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay },
});

export default function Resume() {
  return (
    <section className="container" style={{ padding: "clamp(16px, 5vw, 60px) 0" }}>
      <motion.div
        className="card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          background: "#0b0b0b",
          borderRadius: 16,
          padding: "clamp(20px, 5vw, 40px) clamp(14px, 4vw, 30px)",
          color: "#e5e5e5",
          boxShadow: "0 0 25px rgba(0, 153, 255, 0.1)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <h2 style={{ fontSize: 28, color: "#00b4ff", margin: 0 }}>📄 Resume</h2>
          <motion.a
            href={RESUME_PDF}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              background: "linear-gradient(90deg,#00b4ff,#00ffe0)",
              color: "#000",
              padding: "10px 22px",
              borderRadius: 8,
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            ⬇️ Download Resume
          </motion.a>
        </div>

        {/* Profile + Summary */}
        <motion.div {...fade(0.3)} style={{ ...section, marginTop: 24 }}>
          <h3 style={{ fontSize: 24, color: "#00b4ff", margin: "0 0 4px" }}>Kuldip K Mahale</h3>
          <p style={{ margin: "0 0 10px", fontSize: 16, color: "#e5e5e5", fontWeight: 600 }}>
            AI Engineer · Full Stack AI Engineer
          </p>
          <p style={{ margin: "0 0 14px", fontSize: 14, color: "#aaa", overflowWrap: "anywhere" }}>
            ✉️ kuldipmahale2001@gmail.com &nbsp;|&nbsp; 📞 +91 9890371852
          </p>
          <p style={{ margin: 0, color: "#ccc", fontSize: 15, lineHeight: 1.7 }}>
            AI Engineer and Full Stack AI Engineer building end-to-end LLM applications: AI agents,
            RAG pipelines, scalable backends, modern frontends, and cloud deployments. Integrated LLMs
            into production as an AI Intern, and as a freelancer built full-stack apps, smart lead
            management and CRM automation for businesses, and AI workflow automations for social and
            messaging platforms.
          </p>
        </motion.div>

        {/* Experience */}
        <motion.div {...fade(0.45)} style={section}>
          <h4 style={heading}>💻 Work Experience</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.7 }}>
            {EXPERIENCE.map((e, i) => (
              <li key={e.role} style={{ marginTop: i ? 16 : 0 }}>
                <strong>{e.role}</strong> — {e.company}
                <br />
                <span style={{ color: "#aaa" }}>{e.date}</span>
                <p style={{ margin: "6px 0 0", fontSize: 14, color: "#ccc" }}>{e.text}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Projects */}
        <motion.div {...fade(0.55)} style={section}>
          <h4 style={heading}>🚀 Projects</h4>
          <ul style={{ padding: "0 0 0 18px", margin: 0, lineHeight: 1.8, color: "#ccc" }}>
            {PROJECTS.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div {...fade(0.65)} style={section}>
          <h4 style={heading}>⚙️ Technical Skills</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 14, lineHeight: 1.6 }}>
            {SKILL_GROUPS.map(([group, items]) => (
              <div key={group}>
                <strong style={{ color: "#e5e5e5" }}>{group}:</strong>{" "}
                <span style={{ color: "#bbb" }}>{items}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div {...fade(0.75)} style={section}>
          <h4 style={heading}>🎓 Education</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>
              <strong>B.Tech — Artificial Intelligence & Machine Learning</strong>, R.C. Patel
              Institute of Technology, Shirpur <br />
              <span style={{ color: "#aaa" }}>CGPA: 8.24 · 2024 – 2027</span>
            </li>
            <li style={{ marginTop: 8 }}>
              <strong>Diploma — Computer Engineering</strong>, R.C. Patel Polytechnic, Shirpur <br />
              <span style={{ color: "#aaa" }}>84.06% · 2021 – 2023</span>
            </li>
          </ul>
        </motion.div>

        {/* Certifications */}
        <motion.div {...fade(0.85)} style={section}>
          <h4 style={heading}>📜 Certifications</h4>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, lineHeight: 1.8 }}>
            <li>🏅 Generative AI with Large Language Models — DeepLearning.AI & AWS (Coursera), July 2026</li>
            <li style={{ marginTop: 6 }}>
              🏅 Product Management with AI (AI Governance & Trust) — AI CERTs (Coursera), September 2026
            </li>
          </ul>
        </motion.div>

        {/* Links */}
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "12px 30px", marginTop: 32 }}>
          {[
            { name: "💻 GitHub", link: "https://github.com/Kuldip8975" },
            { name: "💼 LinkedIn", link: "https://www.linkedin.com/in/kuldip-mahale-ab3a45240/?originalSubdomain=in" },
          ].map((site) => (
            <motion.a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.1, color: "#00b4ff" }}
              style={{ color: "#ccc", textDecoration: "none", fontSize: 15, fontWeight: 500 }}
            >
              {site.name}
            </motion.a>
          ))}
        </div>

        {/* PDF Viewer */}
        <div
          style={{
            marginTop: 32,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "#111",
          }}
        >
          <object
            data={RESUME_PDF}
            type="application/pdf"
            width="100%"
            height="650px"
            style={{ display: "block", maxHeight: "75vh" }}
          >
            <p style={{ padding: 20, color: "#aaa", margin: 0 }}>
              PDF preview isn't supported on this device.{" "}
              <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" style={{ color: "#00b4ff" }}>
                Open the resume
              </a>
            </p>
          </object>
        </div>
      </motion.div>
    </section>
  );
}
