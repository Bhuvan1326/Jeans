'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

export default function CompletionScreen() {
  useEffect(() => {
    const t = setTimeout(() => { window.location.href = 'https://jackie-jeans.vercel.app/' }, 2500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="page-shell" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '100dvh', padding: '0 24px', textAlign: 'center',
    }}>
      <div className="page-content mobile-center" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* Animated circle + checkmark */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.05 }}
          style={{ marginBottom: 40, position: 'relative' }}
        >
          {/* Outer ring pulse */}
          <motion.div
            animate={{ scale: [1, 1.22, 1], opacity: [0.15, 0, 0.15] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            style={{
              position: 'absolute', inset: -16,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(27,58,107,0.14) 0%, transparent 70%)',
            }}
          />
          <div style={{
            width: 88, height: 88, borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 36px rgba(27,58,107,0.3)',
            position: 'relative',
          }}>
            {/* Gloss */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'linear-gradient(145deg, rgba(255,255,255,0.2) 0%, transparent 55%)',
            }} />
            <svg width="38" height="29" viewBox="0 0 38 29" fill="none">
              <motion.path
                d="M3 14.5L14 25L35 3"
                stroke="white"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' }}
              />
            </svg>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.55, ease }}
        >
          <h2 style={{
            fontSize: 'clamp(36px, 9vw, 48px)',
            fontWeight: 700, letterSpacing: '-0.035em',
            color: 'var(--text)', marginBottom: 14, lineHeight: 1.1,
          }}>
            Perfect.
          </h2>
          <p style={{
            fontSize: 17, lineHeight: 1.65,
            color: 'var(--text-muted)',
            maxWidth: 280, margin: '0 auto 44px',
          }}>
            Your fit profile is ready. Taking you to Jackie Jeans now…
          </p>
        </motion.div>

        {/* Pulsing dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          style={{ display: 'flex', gap: 7, alignItems: 'center', marginBottom: 36 }}
        >
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.75, 1, 0.75] }}
              transition={{ repeat: Infinity, duration: 1.3, delay: i * 0.22, ease: 'easeInOut' }}
              style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)' }}
            />
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          onClick={() => { window.location.href = 'https://jackie-jeans.vercel.app/' }}
          className="btn-secondary"
          style={{ paddingLeft: 36, paddingRight: 36 }}
        >
          Go now →
        </motion.button>
      </div>
    </div>
  )
}
