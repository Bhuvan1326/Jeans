'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface CaptionEntry { speaker: 'ai' | 'user'; text: string }
interface Props { captions: CaptionEntry[] }

export default function VoiceCaption({ captions }: Props) {
  return (
    <div style={{
      width: '100%', maxWidth: 380,
      display: 'flex', flexDirection: 'column', gap: 8,
      padding: '0 4px',
    }}>
      <AnimatePresence initial={false}>
        {captions.map((entry, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: 'flex',
              justifyContent: entry.speaker === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <div style={{
              maxWidth: '80%',
              padding: '10px 15px',
              borderRadius: entry.speaker === 'ai'
                ? '4px 18px 18px 18px'
                : '18px 4px 18px 18px',
              fontSize: 14,
              lineHeight: 1.5,
              background: entry.speaker === 'ai'
                ? 'var(--surface)'
                : 'var(--accent)',
              color: entry.speaker === 'ai' ? 'var(--text)' : '#fff',
              border: entry.speaker === 'ai'
                ? '1px solid var(--border)'
                : 'none',
              boxShadow: entry.speaker === 'ai'
                ? 'var(--shadow-sm)'
                : '0 2px 12px rgba(27,58,107,0.22)',
              fontWeight: entry.speaker === 'user' ? 500 : 400,
            }}>
              {entry.text}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
