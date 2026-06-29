'use client'

import { motion } from 'framer-motion'

interface OptionCardProps {
  label: string
  desc?: string
  selected: boolean
  onClick: () => void
  index?: number
  style?: React.CSSProperties
}

export default function OptionCard({ label, desc, selected, onClick, index = 0, style }: OptionCardProps) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.055, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`option-card${selected ? ' selected' : ''}`}
      aria-pressed={selected}
      style={{ background: selected ? 'var(--accent-light)' : 'var(--surface)', ...style }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 16, fontWeight: 600,
            color: selected ? 'var(--accent)' : 'var(--text)',
            marginBottom: desc ? 3 : 0,
            letterSpacing: '-0.015em',
            lineHeight: 1.3,
          }}>
            {label}
          </div>
          {desc && (
            <div style={{
              fontSize: 13, color: 'var(--text-muted)',
              lineHeight: 1.45, fontWeight: 400,
            }}>
              {desc}
            </div>
          )}
        </div>

        {/* Animated check */}
        <motion.div
          initial={false}
          animate={{
            scale: selected ? 1 : 0.4,
            opacity: selected ? 1 : 0,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 26 }}
          style={{
            width: 24, height: 24, borderRadius: '50%',
            background: 'var(--accent)', flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
            <path d="M1 4l3.5 3L10 1" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </div>
    </motion.button>
  )
}
