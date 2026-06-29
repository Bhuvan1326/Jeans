'use client'

import { motion } from 'framer-motion'

interface Props {
  brands: string[]
  value: Record<string, string>
  onChange: (v: Record<string, string>) => void
}

export default function BrandSizeEntry({ brands, value, onChange }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {brands.map((brand, i) => (
        <motion.div
          key={brand}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        >
          <label style={{
            display: 'block',
            fontSize: 11, fontWeight: 700,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: 8,
            paddingLeft: 2,
          }}>
            {brand}
          </label>
          <input
            type="text"
            placeholder="e.g. 32×30, Size 10, M"
            value={value[brand] ?? ''}
            onChange={e => onChange({ ...value, [brand]: e.target.value })}
            className={`premium-text-input${value[brand] ? ' has-value' : ''}`}
            aria-label={`Size in ${brand}`}
          />
        </motion.div>
      ))}
    </div>
  )
}
