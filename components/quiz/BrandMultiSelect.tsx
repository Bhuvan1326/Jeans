'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { BRANDS } from '@/lib/questions'

interface Props { value: string[]; onChange: (v: string[]) => void }

export default function BrandMultiSelect({ value, onChange }: Props) {
  function toggle(brand: string) {
    onChange(value.includes(brand) ? value.filter(b => b !== brand) : [...value, brand])
  }

  return (
    <div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.022 } } }}
        style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
      >
        {BRANDS.map(brand => {
          const selected = value.includes(brand)
          return (
            <motion.button
              key={brand}
              variants={{
                hidden: { opacity: 0, scale: 0.88, y: 4 },
                visible: { opacity: 1, scale: 1, y: 0 },
              }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => toggle(brand)}
              className={`brand-chip${selected ? ' selected' : ''}`}
              aria-pressed={selected}
            >
              <AnimatePresence initial={false}>
                {selected && (
                  <motion.span
                    key="check"
                    initial={{ width: 0, opacity: 0, marginRight: 0 }}
                    animate={{ width: 14, opacity: 1, marginRight: 2 }}
                    exit={{ width: 0, opacity: 0, marginRight: 0 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    style={{ display: 'inline-flex', alignItems: 'center', overflow: 'hidden', flexShrink: 0 }}
                  >
                    <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                      <path d="M1 4l3 3L10 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.span>
                )}
              </AnimatePresence>
              {brand}
            </motion.button>
          )
        })}
      </motion.div>

      <AnimatePresence>
        {value.length > 0 && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            style={{ marginTop: 16, fontSize: 13, color: 'var(--text-muted)', paddingLeft: 2 }}
          >
            {value.length} brand{value.length !== 1 ? 's' : ''} selected
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
