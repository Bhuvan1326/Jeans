'use client'

import { motion } from 'framer-motion'
import { FRUSTRATION_OPTIONS } from '@/lib/questions'

interface Props { value: string | null; onChange: (v: string) => void }

export default function FrustrationSelect({ value, onChange }: Props) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      {FRUSTRATION_OPTIONS.map((opt, i) => {
        const selected = value === opt.value
        return (
          <motion.button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.045, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`option-card${selected ? ' selected' : ''}`}
            aria-pressed={selected}
            style={{
              minHeight: 92, padding: '18px 16px',
              background: selected ? 'var(--accent-light)' : 'var(--surface)',
              alignItems: 'flex-start',
            }}
          >
            <div style={{ fontSize: 24, marginBottom: 10, lineHeight: 1 }}>{opt.emoji}</div>
            <div style={{
              fontSize: 14, fontWeight: 600, lineHeight: 1.3,
              color: selected ? 'var(--accent)' : 'var(--text)',
              letterSpacing: '-0.01em',
            }}>
              {opt.label}
            </div>
            {selected && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 26 }}
                style={{
                  position: 'absolute', top: 12, right: 12,
                  width: 18, height: 18, borderRadius: '50%',
                  background: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                  <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
