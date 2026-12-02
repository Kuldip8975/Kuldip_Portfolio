import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Certifications from the resume + internship certificates that back the Experience page.
// Add an `img` path (in /public/certs) to show a preview and a View button.
const CERTS = {
  certs: [
    {
      title: "Generative AI with Large Language Models",
      org: "DeepLearning.AI & AWS (Coursera)",
      date: "July 2026",
    },
    {
      title: "Product Management with AI (AI Governance & Trust)",
      org: "AI CERTs (Coursera)",
      date: "September 2026",
    },
  ],
  internships: [
    {
      title: "AI/ML Intern",
      org: "Infosys Springboard",
      date: "2025",
      img: "/certs/infosys.jpg",
    },
    {
      title: "Web Developer Intern",
      org: "anAccord Web World",
      date: "2023",
      img: "/certs/flipkart.jpg",
    },
  ],
};

const TABS = [
  { id: "certs", label: "Certifications" },
  { id: "internships", label: "Internships" },
];

export default function Certificates() {
  const [tab, setTab] = useState("certs");
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section className="container" style={{ padding: "clamp(16px, 4vw, 40px) 0" }}>
      <div className="card" style={{ background: "#111", borderRadius: 12, padding: "clamp(16px, 4vw, 24px)" }}>
        <h2 style={{ fontSize: "1.8rem", color: "#fff", marginBottom: 4 }}>Certificates 🏅</h2>
        <p className="lead" style={{ color: "#aaa" }}>
          Certifications in Generative AI and LLMs, plus my internship certificates.
        </p>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          {TABS.map(({ id: t, label }) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={tab === t ? "tab active" : "tab"}
              style={{
                padding: "8px 18px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: tab === t ? "#007bff" : "#333",
                color: "#fff",
                fontWeight: 500,
                transition: "0.3s",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div
          className="certs-grid"
          style={{
            marginTop: 28,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))",
            gap: 20,
          }}
        >
          <AnimatePresence mode="wait">
            {CERTS[tab].map((c, idx) => (
              <motion.div
                key={c.title}
                className="cert card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 15px rgba(0, 123, 255, 0.4)",
                }}
                style={{
                  background: "#1a1a1a",
                  borderRadius: 12,
                  padding: 16,
                  color: "#fff",
                }}
              >
                {c.img ? (
                  <img
                    src={c.img}
                    alt={c.title}
                    style={{
                      width: "100%",
                      height: 160,
                      borderRadius: 10,
                      objectFit: "cover",
                      marginBottom: 12,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      height: 90,
                      borderRadius: 10,
                      marginBottom: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 40,
                      background: "linear-gradient(135deg, rgba(0,123,255,0.25), rgba(0,255,224,0.08))",
                    }}
                  >
                    🏅
                  </div>
                )}
                <strong style={{ fontSize: 16 }}>{c.title}</strong>
                <div className="muted" style={{ fontSize: 13, color: "#bbb" }}>
                  {c.org} • {c.date}
                </div>

                {c.img && <div style={{ marginTop: 12 }}>
                  <button
                    className="btn"
                    onClick={() => setSelectedCert(c)}
                    style={{
                      background: "#007bff",
                      border: "none",
                      color: "white",
                      borderRadius: 6,
                      padding: "6px 14px",
                      cursor: "pointer",
                    }}
                  >
                    View
                  </button>
                </div>}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.8)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              zIndex: 1000,
            }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.img
              src={selectedCert.img}
              alt={selectedCert.title}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              style={{
                maxWidth: "90%",
                maxHeight: "85%",
                borderRadius: 10,
                boxShadow: "0 0 25px rgba(255,255,255,0.2)",
              }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
