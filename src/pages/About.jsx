import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaGraduationCap } from "react-icons/fa";

const EDUCATION = [
  {
    Icon: FaUniversity,
    title: "B.Tech in Artificial Intelligence and Machine Learning",
    school: "R.C. Patel Institute of Technology, Shirpur",
    detail: "CGPA: 8.24",
    years: "2024 – 2027",
  },
  {
    Icon: FaGraduationCap,
    title: "Diploma in Computer Engineering",
    school: "R.C. Patel Polytechnic, Shirpur",
    detail: "Percentage: 84.06%",
    years: "2021 – 2023",
  },
];

const gradientText = {
  background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
};
const para = { fontSize: "1.1rem", color: "rgba(255,255,255,0.85)", marginBottom: "1rem" };

const AboutMe = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #0d0d0d, #000)",
        color: "white",
        padding: "3rem 1rem",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="about-card"
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "left",
          marginTop: "1rem",
          lineHeight: 1.8,
          background: "rgba(255,255,255,0.04)",
          padding: "clamp(1.5rem, 5vw, 3rem) clamp(1.1rem, 5vw, 3.5rem)",
          borderRadius: "18px",
          boxShadow: "0 0 25px rgba(0,255,200,0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h2 style={{ fontSize: "clamp(1.5rem, 5vw, 1.9rem)", marginBottom: "1.2rem", ...gradientText }}>
          About Me
        </h2>

        <p style={para}>
          Hi, I'm <strong>Kuldip Mahale</strong> — an <strong>AI Engineer and Full Stack AI
          Engineer</strong>. I build end-to-end LLM applications: <strong>AI agents</strong>,{" "}
          <strong>RAG pipelines</strong>, scalable backends, modern frontends, and cloud deployments.
        </p>

        <p style={para}>
          As an AI Intern I integrated LLMs (OpenAI and Claude APIs) into a production security
          platform. As a freelancer I've built full-stack apps, smart lead management and CRM
          automation for businesses, and AI workflow automations for social and messaging platforms.
        </p>

        <p style={{ ...para, marginBottom: 0 }}>
          My projects — HCPilot AI, FoundryOS AI and QNIX — are each built and deployed end to end:
          LangGraph agents and RAG on the AI side, FastAPI and PostgreSQL on the backend, React on the
          frontend, and AWS, Docker and CI/CD to ship them. I'm currently pursuing a B.Tech in
          Artificial Intelligence & Machine Learning.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{ marginTop: "3rem" }}
        >
          <h3 style={{ fontSize: "1.6rem", marginBottom: "1.5rem", ...gradientText }}>Education</h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
            {EDUCATION.map(({ Icon, title, school, detail, years }) => (
              <motion.div
                key={title}
                whileHover={{ scale: 1.02, boxShadow: "0 0 25px rgba(0,255,200,0.15)" }}
                transition={{ duration: 0.3 }}
                className="about-edu-card"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "14px",
                  padding: "clamp(1rem, 3vw, 1.5rem) clamp(1rem, 4vw, 2rem)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                }}
              >
                <Icon size={38} color="var(--accent)" />
                <div>
                  <h4
                    style={{
                      color: "var(--accent)",
                      margin: "0 0 0.4rem",
                      fontSize: "clamp(1.05rem, 3.5vw, 1.25rem)",
                      lineHeight: 1.35,
                    }}
                  >
                    {title}
                  </h4>
                  <p style={{ color: "rgba(255,255,255,0.85)", margin: "0 0 0.2rem" }}>
                    <strong>{school}</strong>
                  </p>
                  <p style={{ color: "rgba(255,255,255,0.7)", margin: 0 }}>
                    {detail} · {years}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;
