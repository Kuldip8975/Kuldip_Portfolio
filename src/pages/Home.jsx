import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import "../CSS/Home.css"
import '../index.css'
// 🔥 Firebase
import { db } from '../firebase'
import { ref, onValue, runTransaction } from 'firebase/database'
// 🖼️ Import Assets
import photo from '../../public/photo.jpg'
import githubLogo from '../../public/github.png'
import linkedinLogo from '../../public/linkedin.png'
import gmailLogo from '../../public/gmail.png'
import whatsappLogo from '../../public/whatsapp.png'
import instagramLogo from '../../public/insta.png'
import facebookLogo from '../../public/facebook.png'

export default function Home() {
  const [visitorCount, setVisitorCount] = useState(null)

  useEffect(() => {
    const visitorRef = ref(db, 'visitorCount')
    runTransaction(visitorRef, (current) => (current || 0) + 1)
    const unsubscribe = onValue(visitorRef, (snapshot) => {
      setVisitorCount(snapshot.val())
    })
    return () => unsubscribe()
  }, [])

  const professions = [
    'AIML Student',
    'Aspiring Data Scientist',
    'Machine Learning',
    'AI Projects',
    'Developer'
  ]

  const quickLinks = [
    { img: githubLogo, title: 'GitHub', link: 'https://github.com/Kuldip8975' },
    { img: linkedinLogo, title: 'LinkedIn', link: 'https://www.linkedin.com/in/kuldip-mahale-ab3a45240/?originalSubdomain=in' },
    { img: gmailLogo, title: 'Email', link: 'mailto:kuldipmahale2001@gmail.com' },
    { img: whatsappLogo, title: 'WhatsApp', link: 'https://wa.me/+919890371852' },
    { img: instagramLogo, title: 'Instagram', link: 'https://www.instagram.com/accounts/login/?hl=en' },
    { img: facebookLogo, title: 'Facebook', link: 'https://www.facebook.com/' },
  ]

  return (
    <section className="home-section">
      {/* Typing Effect Styles */}
      <style>
        {`
          @keyframes typing { from { width: 0; } to { width: 100%; } }
          @keyframes blink { 50% { border-color: transparent; } }
          @keyframes pulse-ring {
            0% { transform: scale(1); opacity: 0.8; }
            100% { transform: scale(2.2); opacity: 0; }
          }
        `}
      </style>

      {/* Top Section: Photo + Info */}
      <div className="home-top">
        {/* Left: Glowing Photo */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="photo-container"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="photo-ring"
          />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="photo-frame"
          >
            <motion.img
              src={photo}
              alt="Kuldip Mahale"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="profile-photo"
            />
          </motion.div>
        </motion.div>

        {/* Right: Info Section */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="home-info"
        >
          <h1 className="home-title">
            Hi, I'm{' '}
            <motion.span
              animate={{ backgroundPositionX: ['0%', '200%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="home-name"
            >
              Kuldip Mahale
            </motion.span>
          </h1>

          {/* Typing Animated Text */}
          <p className="typing-effect">
            AIML Student | Tech Student | Aspiring Data Scientist
          </p>

          {/* Profession Tags */}
          <motion.div className="profession-tags">
            {professions.map((role, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, background: 'linear-gradient(90deg,var(--accent),var(--accent-2))' }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="profession-tag"
              >
                {role}
              </motion.div>
            ))}
          </motion.div>

          {/* Info Cards */}
          <motion.div className="info-cards">
            {[
              { label: '📍 Location', value: 'Shirpur, Maharashtra, India' },
              { label: '💼 Focus Areas', value: 'AI/ML, Data Science, Projects, Problem Solving' },
              { label: '📧 Contact', value: 'kuldipmahale2001@gmail.com' },
            ].map((info, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 250 }}
                className="info-card"
              >
                <strong>{info.label}</strong>
                <p>{info.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Quick Links */}
      <motion.div className="quick-links">
        <h2 className="quick-links-title">Connect with me</h2>
        <div className="quick-links-list">
          {quickLinks.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              title={item.title}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 250 }}
            >
              <motion.img
                src={item.img}
                alt={item.title}
                whileHover={{ filter: 'drop-shadow(0 0 15px var(--accent)) brightness(1.2)' }}
                className="quick-link-img"
              />
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* 🔥 Visitor Counter — Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        style={{
          display: 'flex',
          justifyContent: 'center',
          margin: '32px 0 16px',
        }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '8px 12px',
            maxWidth: '100%',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.12))',
            border: '1px solid rgba(139,92,246,0.35)',
            borderRadius: '50px',
            padding: '12px clamp(16px, 5vw, 28px)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 4px 24px rgba(139,92,246,0.15)',
          }}
        >
          {/* Live pulse dot */}
          <div style={{ position: 'relative', width: 12, height: 12 }}>
            <span style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: '#4ade80',
              animation: 'pulse-ring 1.5s ease-out infinite',
            }} />
            <span style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: '#4ade80',
            }} />
          </div>

          <span style={{ fontSize: '14px', color: '#c4b5fd', fontWeight: 500, letterSpacing: '0.3px' }}>
            👁️ Profile Visits:
          </span>

          <motion.span
            key={visitorCount}
            initial={{ scale: 1.4, color: '#ffffff' }}
            animate={{ scale: 1, color: '#a78bfa' }}
            transition={{ duration: 0.4 }}
            style={{ fontSize: '20px', fontWeight: 700, color: '#a78bfa', minWidth: '40px', textAlign: 'center' }}
          >
            {visitorCount !== null ? visitorCount.toLocaleString() : '—'}
          </motion.span>

          <span style={{ fontSize: '12px', opacity: 0.5, color: '#c4b5fd' }}>LIVE</span>
        </motion.div>
      </motion.div>

    </section>
  )
}