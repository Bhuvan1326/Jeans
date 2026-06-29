'use client'

import OptionCard from './OptionCard'

const OPTIONS = [
  { value: 'Snug', label: 'Snug', desc: 'Sits firmly — no gap, no movement.' },
  { value: 'Slightly Relaxed', label: 'Slightly Relaxed', desc: 'Comfortable without any pulling or tightness.' },
  { value: 'Relaxed', label: 'Relaxed', desc: 'Loose and easy — plenty of room to breathe.' },
] as const

type WaistFitValue = typeof OPTIONS[number]['value']
interface Props { value: WaistFitValue | null; onChange: (v: WaistFitValue) => void }

export default function WaistFitSelect({ value, onChange }: Props) {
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
