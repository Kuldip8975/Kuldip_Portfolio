import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./Skills.css";

const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";
const SI = "https://cdn.simpleicons.org/";

// Orbs: the core Full Stack AI toolkit from the resume
// white: true turns a dark logo white so it shows on the dark background
const SKILLS = [
  { name: "Python", logo: DEV + "python/python-original.svg" },
  { name: "Claude API", logo: SI + "anthropic/ffffff" },
  { name: "LangGraph", logo: SI + "langchain/ffffff" },
  { name: "FastAPI", logo: DEV + "fastapi/fastapi-original.svg" },
  { name: "React", logo: DEV + "react/react-original.svg" },
  { name: "Redux", logo: DEV + "redux/redux-original.svg" },
  { name: "Vite", logo: DEV + "vitejs/vitejs-original.svg" },
  { name: "PostgreSQL", logo: DEV + "postgresql/postgresql-original.svg" },
  { name: "SQLAlchemy", logo: DEV + "sqlalchemy/sqlalchemy-original.svg", white: true },
  { name: "MongoDB", logo: DEV + "mongodb/mongodb-original.svg" },
  { name: "Docker", logo: DEV + "docker/docker-original.svg" },
  { name: "AWS", logo: DEV + "amazonwebservices/amazonwebservices-original.svg", white: true },
  { name: "GitHub Actions", logo: DEV + "githubactions/githubactions-original.svg" },
  { name: "Cloudflare", logo: DEV + "cloudflare/cloudflare-original.svg" },
  { name: "Django", logo: DEV + "django/django-plain.svg", white: true },
  { name: "Scikit-learn", logo: DEV + "scikitlearn/scikitlearn-original.svg" },
  { name: "Pandas", logo: DEV + "pandas/pandas-original.svg", white: true },
  { name: "Git", logo: DEV + "git/git-original.svg" },
];

// Same groups as the Technical Skills section of the resume
const ROWS = [
  [
    {
      title: "Generative AI & LLMs",
      items: ["LLM Integration", "Prompt Engineering", "Anthropic Claude API", "Groq", "OpenAI API", "Model Orchestration"],
    },
    {
      title: "RAG & AI Agents",
      items: ["RAG Pipelines", "FAISS", "LangGraph", "Multi-Agent Systems", "Tool-Calling Agents", "MCP", "Gemini Embedding 001"],
    },
    {
      title: "Backend, APIs & Databases",
      items: ["FastAPI", "REST APIs", "SQLAlchemy", "Alembic", "PostgreSQL", "MySQL", "MongoDB", "Supabase"],
    },
    {
      title: "Frontend",
      items: ["React.js", "Redux", "Vite", "JavaScript", "HTML5", "CSS3"],
    },
    {
      title: "Cloud & Deployment",
      items: ["AWS (EC2, RDS, Elastic Beanstalk)", "Docker", "CI/CD (GitHub Actions)", "Cloudflare Workers"],
    },
    {
      title: "Programming Languages",
      items: ["Python (OOP)", "JavaScript", "SQL"],
    },
    {
      title: "Machine Learning",
      items: ["Scikit-learn", "XGBoost", "Random Forest", "Model Evaluation", "Feature Engineering", "NLP"],
    },
    {
      title: "Tools & Platforms",
      items: ["Git", "GitHub", "GitHub Copilot", "Codex", "VS Code", "Pandas", "NumPy", "Matplotlib", "Streamlit", "Django"],
    },
  ],
];

export default function Skills() {
  const stageRef = useRef();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const circles = Array.from(stage.querySelectorAll(".skill-circle"));
    // clientWidth/Height ignore the entry scale animation, unlike getBoundingClientRect
    const stageW = stage.clientWidth;
    const stageH = stage.clientHeight;
    const placed = [];

    const isOverlapping = (x, y, size) =>
      placed.some((p) => {
        const dx = p.x - x;
        const dy = p.y - y;
        return Math.sqrt(dx * dx + dy * dy) < p.size / 2 + size / 2 + gap;
      });

    // Spacing and drift scale with orb size so small (mobile) orbs don't pile up
    const orbSize = circles[0]?.offsetWidth || 110;
    const isSmall = stage.clientWidth < 600;
    const gap = isSmall ? orbSize * 0.2 : Math.max(10, orbSize * 0.35);
    const drift = orbSize * (isSmall ? 0.5 : 0.9);

    circles.forEach((circle) => {
      const size = circle.offsetWidth;
      let x, y, tries = 0;
      do {
        // keep a drift-sized margin so floating orbs stay inside the stage
        x = drift / 2 + Math.random() * Math.max(0, stageW - size - drift);
        y = drift / 2 + Math.random() * Math.max(0, stageH - size - drift);
        tries++;
      } while (isOverlapping(x, y, size) && tries < 300);

      placed.push({ x, y, size });
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;

      const dx = (Math.random() - 0.5) * drift;
      const dy = (Math.random() - 0.5) * drift;
      circle.animate(
        [{ transform: "translate(0, 0)" }, { transform: `translate(${dx}px, ${dy}px)` }],
        {
          duration: 5000 + Math.random() * 2000,
          direction: "alternate",
          iterations: Infinity,
          easing: "ease-in-out",
        }
      );
    });
  }, []);

  return (
    <section className="skills-container" id="skills">
      {/* Header */}
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl text-cyan-400 font-semibold mb-3">My Skills</h2>
        <div className="w-28 h-[2px] bg-cyan-400 mx-auto mb-6"></div>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          The full stack I use to build AI products — from LLM agents and RAG to APIs, UI and cloud.
        </p>
      </motion.div>

      {/* Floating Orbs with page-load + hover highlight animation */}
      <motion.div
        className="skills-stage relative mx-auto mb-20"
        ref={stageRef}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{
          borderRadius: "25px",
          background: "radial-gradient(circle at 50% 50%, #0a0a0a, #101010)",
          overflow: "hidden",
          boxShadow: "inset 0 0 60px rgba(0,255,255,0.07)",
          position: "relative",
        }}
      >
        {SKILLS.map((s, i) => (
          <motion.div
            key={s.name}
            className="skill-circle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }}
            whileHover={{
              scale: 1.3,
              boxShadow: "0 0 35px 10px rgba(0,255,255,0.6)",
              background: "rgba(0,255,255,0.12)",
            }}
            style={{
              borderRadius: "50%",
              position: "absolute",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              background: "rgba(0,255,255,0.06)",
              border: "1px solid rgba(0,255,255,0.25)",
              backdropFilter: "blur(8px)",
              cursor: "pointer",
              transition: "box-shadow 0.4s ease, background 0.4s ease",
            }}
          >
            <motion.img
              src={s.logo}
              alt={s.name}
              style={{
                filter: s.white
                  ? "brightness(0) invert(1) drop-shadow(0 0 8px rgba(0,255,255,0.4))"
                  : "drop-shadow(0 0 8px rgba(0,255,255,0.4)) brightness(1.2)",
              }}
              whileHover={{
                filter: s.white
                  ? "brightness(0) invert(1) drop-shadow(0 0 12px rgba(0,255,255,0.9))"
                  : "drop-shadow(0 0 12px rgba(0,255,255,0.9)) brightness(1.6)",
                rotate: [0, 6, -6, 0],
                transition: { duration: 0.5 },
              }}
            />
            <span
              style={{
                color: "rgba(180,255,255,0.9)",
                fontWeight: 500,
                letterSpacing: "0.3px",
              }}
            >
              {s.name}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Skills Table (Text Section) */}
      <div className="skills-table">
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="skills-row">
            {row.map((col, colIndex) => (
              <motion.div
                key={col.title}
                className="skill-box"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{
                  duration: 0.6,
                  delay: (rowIndex + colIndex) * 0.1,
                }}
              >
                <h3>{col.title}</h3>
                <ul>
                  {col.items.map((item, i) => (
                    <motion.li key={i} whileHover={{ x: 6, color: "#00ffc8" }}>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
