'use client'

import { motion } from 'framer-motion'

interface QuizProgressProps {
  current: number
  total: number
}

export default function QuizProgress({ current, total }: QuizProgressProps) {
  const pct = Math.round((current / total) * 100)

  return (
    <div className="quiz-header mobile-center" style={{ width: '100%', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 9 }}>
        <span style={{
          fontSize: 9.5, fontWeight: 700, letterSpacing: '0.13em',
          textTransform: 'uppercase', color: 'var(--accent)', opacity: 0.5,
        }}>
          Your Fit Profile
        </span>
        <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '-0.01em' }}>
          Step {current} of {total}
        </span>
      </div>

      {/* Track */}
      <div style={{
        height: 2.5, background: 'rgba(27,58,107,0.1)',
        borderRadius: 999, overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: `${Math.max(0, ((current - 1) / total) * 100)}%` }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-mid) 100%)',
            borderRadius: 999,
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 5 }}>
        <motion.span
          key={pct}
          initial={{ opacity: 0, y: -3 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: 10, color: 'var(--text-subtle)', fontWeight: 500 }}
        >
          {pct}%
        </motion.span>
      </div>
    </div>
  )
}
