'use client'

import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

interface Props { onStart: () => void }

export default function IntroScreen({ onStart }: Props) {
  return (
    <div className="page-shell" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      minHeight: '100dvh', padding: '0 24px',
    }}>
      <div className="page-content mobile-center" style={{ width: '100%' }}>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
          style={{ textAlign: 'center', marginBottom: 52, paddingTop: 'env(safe-area-inset-top, 32px)' }}
        >
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px',
            boxShadow: '0 4px 18px rgba(27,58,107,0.24)',
          }}>
            <span style={{ color: '#fff', fontSize: 21, fontWeight: 700, letterSpacing: '-0.03em' }}>J</span>
          </div>
          <p style={{
            fontSize: 10, fontWeight: 700, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'var(--accent)', opacity: 0.45,
          }}>
            Jackie Jeans
          </p>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <h1 style={{
            fontSize: 'clamp(36px, 9vw, 46px)',
            fontWeight: 700, lineHeight: 1.12,
            letterSpacing: '-0.035em',
            color: 'var(--text)', marginBottom: 16,
          }}>
            Your perfect fit<br />starts here.
          </h1>
          <p style={{
            fontSize: 17, lineHeight: 1.65,
            color: 'var(--text-muted)',
            maxWidth: 300, margin: '0 auto',
          }}>
            Tell us about yourself and we&apos;ll find jeans that feel made for you.
          </p>
        </motion.div>

        {/* Stats card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease }}
          style={{
            background: 'var(--surface)',
            borderRadius: 20,
            border: '1.5px solid var(--border)',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            overflow: 'hidden',
            marginBottom: 44,
          }}
        >
          {[
            { icon: '⏱', v: '3 min', l: 'to complete' },
            { icon: '✦', v: '10', l: 'questions' },
            { icon: '🔒', v: '100%', l: 'private' },
          ].map((item, i, arr) => (
            <div key={i} style={{
              flex: 1, padding: '20px 12px', textAlign: 'center',
              borderRight: i < arr.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{ fontSize: 22, marginBottom: 7 }}>{item.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 2, letterSpacing: '-0.02em' }}>{item.v}</div>
              <div style={{ fontSize: 11, color: 'var(--text-subtle)' }}>{item.l}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease }}
        >
          <button className="btn-cta" onClick={onStart} aria-label="Start the fit quiz">
            Start the quiz
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ opacity: 0.82, flexShrink: 0 }}>
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          style={{
            textAlign: 'center', marginTop: 20,
            fontSize: 12, color: 'var(--text-subtle)',
            paddingBottom: 'env(safe-area-inset-bottom, 24px)',
          }}
        >
          Your answers are never shared or sold.
        </motion.p>
      </div>
    </div>
  )
}
