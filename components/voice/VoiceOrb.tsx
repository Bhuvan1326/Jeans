'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { VoiceState } from '@/lib/useVoiceFlow'

interface Props { state: VoiceState; onStart: () => void }

export default function VoiceOrb({ state, onStart }: Props) {
  const isIdle = state === 'idle'
  const isSpeaking = state === 'speaking'
  const isListening = state === 'listening'
  const isProcessing = state === 'processing'

  return (
    <div style={{
      position: 'relative',
      width: 220, height: 220,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>

      {/* ── Listening: ambient radial glow ── */}
      <AnimatePresence>
        {isListening && (
          <motion.div
            key="listen-ambient"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 0.5, 0], scale: [0.85, 1.35, 0.85] }}
            exit={{ opacity: 0 }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: 200, height: 200, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(27,58,107,0.22) 0%, transparent 68%)',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Speaking: expanding border rings ── */}
      <AnimatePresence>
        {isSpeaking && [0, 1, 2].map(i => (
          <motion.div
            key={`speak-ring-${i}`}
            initial={{ scale: 0.72, opacity: 0.55 }}
            animate={{ scale: 1.7 + i * 0.3, opacity: 0 }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
              delay: i * 0.48,
              ease: [0.4, 0, 0.6, 1],
            }}
            style={{
              position: 'absolute',
              width: 118, height: 118, borderRadius: '50%',
              border: `1.5px solid rgba(27,58,107,${0.3 - i * 0.08})`,
              pointerEvents: 'none',
            }}
          />
        ))}
      </AnimatePresence>

      {/* ── Listening: tight glow ring ── */}
      <AnimatePresence>
        {isListening && (
          <motion.div
            key="listen-ring"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            exit={{ opacity: 0 }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: 138, height: 138, borderRadius: '50%',
              border: '2px solid rgba(27,58,107,0.35)',
              boxShadow: '0 0 20px rgba(27,58,107,0.18)',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Main orb ── */}
      <motion.button
        onClick={isIdle ? onStart : undefined}
        whileHover={isIdle ? { scale: 1.05 } : {}}
        whileTap={isIdle ? { scale: 0.95 } : {}}
        animate={isListening ? { scale: [1, 1.03, 1] } : { scale: 1 }}
        transition={isListening
          ? { repeat: Infinity, duration: 2.2, ease: 'easeInOut' }
          : { duration: 0.18 }
        }
        aria-label={isIdle ? 'Tap to start the voice quiz' : undefined}
        style={{
          position: 'relative',
          width: 124, height: 124, borderRadius: '50%',
          background: isListening
            ? 'radial-gradient(circle at 36% 30%, #3A6BC9 0%, #1B3A6B 68%)'
            : isSpeaking
            ? 'radial-gradient(circle at 36% 30%, #4D80E0 0%, #1B3A6B 68%)'
            : isProcessing
            ? 'radial-gradient(circle at 36% 30%, #5A88E8 0%, #2D2A5E 68%)'
            : 'radial-gradient(circle at 36% 30%, #4A7ADE 0%, #1B3A6B 65%)',
          boxShadow: isListening
            ? '0 0 0 10px rgba(27,58,107,0.1), 0 16px 48px rgba(27,58,107,0.42)'
            : isSpeaking
            ? '0 12px 40px rgba(27,58,107,0.38)'
            : '0 8px 36px rgba(27,58,107,0.32)',
          cursor: isIdle ? 'pointer' : 'default',
          border: 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* Gloss overlay */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'linear-gradient(145deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 45%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Specular dot */}
        <div style={{
          position: 'absolute', top: 18, left: 26,
          width: 12, height: 8, borderRadius: '50%',
          background: 'rgba(255,255,255,0.28)',
          filter: 'blur(3px)',
          pointerEvents: 'none',
        }} />

        {/* ── Idle: mic icon ── */}
        <AnimatePresence mode="wait">
          {isIdle && (
            <motion.svg
              key="mic"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              width="44" height="44" viewBox="0 0 44 44" fill="none"
            >
              <rect x="15" y="6" width="14" height="21" rx="7" fill="rgba(255,255,255,0.92)"/>
              <path d="M8 22c0 7.73 6.27 14 14 14s14-6.27 14-14" stroke="rgba(255,255,255,0.88)" strokeWidth="2.2" strokeLinecap="round"/>
              <line x1="22" y1="36" x2="22" y2="41" stroke="rgba(255,255,255,0.8)" strokeWidth="2.2" strokeLinecap="round"/>
            </motion.svg>
          )}

          {/* ── Speaking: equalizer bars ── */}
          {isSpeaking && (
            <motion.div
              key="eq"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{ display: 'flex', gap: 5, alignItems: 'center' }}
            >
              {[14, 24, 18, 30, 16, 22, 12].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ scaleY: [0.35, 1, 0.35] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.65 + i * 0.09,
                    delay: i * 0.08,
                    ease: 'easeInOut',
                  }}
                  style={{
                    width: 3.5, height: h,
                    borderRadius: 3, background: 'rgba(255,255,255,0.9)',
                    transformOrigin: 'center', flexShrink: 0,
                  }}
                />
              ))}
            </motion.div>
          )}

          {/* ── Listening: reactive waveform ── */}
          {isListening && (
            <motion.div
              key="wave"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              style={{ display: 'flex', gap: 4, alignItems: 'center' }}
            >
              {[7, 18, 28, 22, 30, 18, 8].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ scaleY: [0.25, 1, 0.25] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.52 + i * 0.07,
                    delay: i * 0.07,
                    ease: 'easeInOut',
                  }}
                  style={{
                    width: 4, height: h,
                    borderRadius: 3, background: 'rgba(255,255,255,0.96)',
                    transformOrigin: 'center', flexShrink: 0,
                  }}
                />
              ))}
            </motion.div>
          )}

          {/* ── Processing: spinner ── */}
          {isProcessing && (
            <motion.div
              key="spin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.15 }, rotate: { repeat: Infinity, duration: 0.85, ease: 'linear' } }}
              style={{
                width: 34, height: 34, borderRadius: '50%',
                border: '2.8px solid rgba(255,255,255,0.22)',
                borderTopColor: 'rgba(255,255,255,0.92)',
                flexShrink: 0,
              }}
            />
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
