'use client'

import { motion } from 'framer-motion'

interface QuizNavProps {
  onBack?: () => void
  onNext: () => void
  canGoBack: boolean
  nextLabel?: string
  nextDisabled?: boolean
  isOptional?: boolean
  onSkip?: () => void
}

export default function QuizNav({
  onBack, onNext, canGoBack, nextLabel = 'Continue',
  nextDisabled, isOptional, onSkip,
}: QuizNavProps) {
  return (
    <div className="nav-footer">
      <div className="mobile-center" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <motion.button
          className="btn-cta"
          onClick={onNext}
          disabled={nextDisabled}
          whileTap={!nextDisabled ? { scale: 0.978 } : undefined}
          aria-label={nextLabel}
        >
          {nextLabel}
          {!nextDisabled && (
            <motion.svg
              width="16" height="16" viewBox="0 0 16 16" fill="none"
              style={{ opacity: 0.8, flexShrink: 0 }}
              initial={{ x: 0 }}
              animate={{ x: [0, 2, 0] }}
              transition={{ repeat: Infinity, repeatDelay: 2, duration: 0.5 }}
            >
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </motion.svg>
          )}
        </motion.button>

        {(canGoBack || isOptional) && (
          <div style={{ display: 'flex', gap: 10 }}>
            {canGoBack && (
              <button
                className="btn-secondary"
                onClick={onBack}
                style={{ flex: 1 }}
                aria-label="Go back"
              >
                ← Back
              </button>
            )}
            {isOptional && onSkip && (
              <button
                className="btn-secondary"
                onClick={onSkip}
                style={{ flex: 1 }}
                aria-label="Skip this question"
              >
                Skip
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
