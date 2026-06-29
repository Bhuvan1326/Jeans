'use client'

import OptionCard from './OptionCard'

const OPTIONS = [
  { value: 'High Rise', label: 'High Rise', desc: 'Above the natural waist — sits near the navel.' },
  { value: 'Mid Rise', label: 'Mid Rise', desc: 'At the natural waist — the most versatile option.' },
  { value: 'Low Rise', label: 'Low Rise', desc: 'Below the navel — hip-skimming silhouette.' },
] as const

type RiseValue = typeof OPTIONS[number]['value']
interface Props { value: RiseValue | null; onChange: (v: RiseValue) => void }

export default function RiseSelect({ value, onChange }: Props) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {OPTIONS.map((opt, i) => (
        <OptionCard
          key={opt.value}
          label={opt.label}
          desc={opt.desc}
          selected={value === opt.value}
          onClick={() => onChange(opt.value)}
          index={i}
        />
      ))}
    </div>
  )
}
