'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1] as const

export default function EntryPage() {
  return (
    <div className="page-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh', padding: '0 24px' }}>
      <div className="page-content mobile-center" style={{ width: '100%' }}>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          style={{ textAlign: 'center', paddingTop: 'env(safe-area-inset-top, 24px)', paddingBottom: 56 }}
        >
          <div style={{
            width: 48, height: 48, borderRadius: 13, background: 'var(--accent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '0 4px 16px rgba(27,58,107,0.22)',
          }}>
            <span style={{ color: '#fff', fontSize: 20, fontWeight: 700, letterSpacing: '-0.03em' }}>J</span>
          </div>
          <p style={{
            fontSize: 10, fontWeight: 600, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'var(--accent)', opacity: 0.5, marginBottom: 0,
          }}>
            Jackie Jeans
          </p>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <h1 style={{
            fontSize: 'clamp(38px, 9vw, 48px)',
            fontWeight: 700,
            lineHeight: 1.12,
            letterSpacing: '-0.035em',
            color: 'var(--text)',
            marginBottom: 18,
          }}>
            Find jeans that<br />
            <em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--accent)' }}>actually</em> fit.
          </h1>
          <p style={{
            fontSize: 17, lineHeight: 1.65,
            color: 'var(--text-muted)',
            maxWidth: 300, margin: '0 auto',
          }}>
            Ten quick questions. Your perfect pair.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 32, marginBottom: 48,
          }}
        >
          {[
            { v: '3 min', l: 'to complete' },
            { v: '10', l: 'questions' },
            { v: '100%', l: 'private' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--accent)', letterSpacing: '-0.02em' }}>{s.v}</div>
              <div style={{ fontSize: 10, color: 'var(--text-subtle)', textTransform: 'uppercase', letterSpacing: '0.07em', marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease }}
          style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
        >
          <Link
            href="/manual"
            className="btn-cta"
            style={{ textDecoration: 'none' }}
            aria-label="Start the manual quiz"
          >
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" style={{ opacity: 0.82, flexShrink: 0 }}>
              <path d="M2.5 13.5L6 12.75L12.5 6.25a1.15 1.15 0 000-1.63l-.12-.12a1.15 1.15 0 00-1.63 0L4.5 10.75l-2 2.75z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round"/>
            </svg>
            Fill it out myself
          </Link>

          <Link
            href="/voice"
            className="btn-secondary"
            style={{ textDecoration: 'none', width: '100%', gap: 8 }}
            aria-label="Start the voice quiz"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ opacity: 0.65, flexShrink: 0 }}>
              <rect x="5" y="1" width="5" height="8" rx="2.5" stroke="currentColor" strokeWidth="1.35"/>
              <path d="M2 7c0 3 2.5 5 5.5 5s5.5-2 5.5-5M7.5 12v2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round"/>
            </svg>
            Use voice instead
          </Link>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          style={{
            textAlign: 'center', marginTop: 28,
            fontSize: 12, color: 'var(--text-subtle)',
            paddingBottom: 'env(safe-area-inset-bottom, 24px)',
          }}
        >
          Free · No account needed
        </motion.p>
      </div>
    </div>
  )
}
