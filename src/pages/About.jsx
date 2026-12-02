import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaSchool, FaGraduationCap } from "react-icons/fa";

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
      {/* --- About Me + Education Section --- */}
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
        {/* --- Header --- */}
        <h2
          style={{
            fontSize: "clamp(1.5rem, 5vw, 1.9rem)",
            marginBottom: "1.2rem",
            background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Me
        </h2>

        {/* --- Description --- */}
        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.85)",
            marginBottom: "1rem",
          }}
        >
          Hi, I'm <strong>Kuldip Mahale</strong> — an{" "}
          <strong>AI/ML Engineer</strong> with hands-on experience building
          machine learning pipelines, AI-driven backend systems, and
          intelligent web applications. I enjoy exploring data, building
          intelligent systems, and creating projects that combine analytics,
          visualization, and real-world problem solving.
        </p>

        <p
          style={{
            fontSize: "1.1rem",
            color: "rgba(255,255,255,0.8)",
            marginBottom: "1rem",
          }}
        >
          Beyond code, I enjoy exploring design, experimenting with motion and
          interaction, and finding ways to blend{" "}
          <strong>artistic creativity</strong> with{" "}
          <strong>technical precision</strong>. My goal is to build solutions
          that not only perform — but also inspire.
        </p>

        <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)" }}>
          Currently pursuing a B.Tech in Artificial Intelligence & Machine
          Learning, with hands-on internship experience spanning AI
          cybersecurity engineering, applied ML pipelines, and full-stack
          development. Skilled in Python, Generative AI, backend engineering,
          and scalable software development — always looking for the next
          opportunity to build impactful, real-world AI solutions.
        </p>

        {/* --- Education Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{ marginTop: "3rem" }}
        >
          <h3
            style={{
              fontSize: "1.6rem",
              marginBottom: "1.5rem",
              background:
                "linear-gradient(90deg, var(--accent), var(--accent-2))",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Education
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            {/* --- Education Card 1 --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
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
              <FaUniversity size={40} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: "var(--accent)",
                    marginBottom: "0.4rem",
                    fontSize: "clamp(1.05rem, 3.5vw, 1.25rem)",
                    lineHeight: 1.35,
                  }}
                >
                  B.Tech in Artificial Intelligence and Machine Learning
                </h4>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    marginBottom: "0.2rem",
                  }}
                >
                  <strong>RCPIT (R.C. Patel Institute of Technology, Shirpur)</strong>{" "}
                  — Shirpur, Maharashtra
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>
                  Pursuing | CGPA: 8.24
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>2024 – 2027</p>
              </div>
            </motion.div>

            {/* --- Education Card 2 --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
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
              <FaGraduationCap size={38} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: "var(--accent)",
                    marginBottom: "0.4rem",
                    fontSize: "clamp(1.05rem, 3.5vw, 1.25rem)",
                    lineHeight: 1.35,
                  }}
                >
                  Diploma in Computer Engineering
                </h4>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    marginBottom: "0.2rem",
                  }}
                >
                  <strong>R.C. Patel Polytechnic</strong> — Shirpur, Maharashtra
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>
                  MSBTE | Percentage: 86.71%
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>2021 – 2023</p>
              </div>
            </motion.div>

            {/* --- Education Card 3 --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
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
              <FaSchool size={36} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: "var(--accent)",
                    marginBottom: "0.4rem",
                    fontSize: "clamp(1.05rem, 3.5vw, 1.25rem)",
                    lineHeight: 1.35,
                  }}
                >
                  Secondary Education (10th Grade)
                </h4>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    marginBottom: "0.2rem",
                  }}
                >
                  <strong>Ekatmata Madymik Vidyalay High School</strong> —
                  Shahapur, Maharashtra
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>
                  Maharashtra Secondary Board | Percentage: 84%
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>Completed in 2021</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;