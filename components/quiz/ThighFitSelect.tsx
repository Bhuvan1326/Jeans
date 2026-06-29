'use client'

import OptionCard from './OptionCard'

const OPTIONS = [
  { value: 'Fitted', label: 'Fitted', desc: 'Close to the leg — clean, tailored silhouette.' },
  { value: 'Relaxed', label: 'Relaxed', desc: 'Some room — comfortable without looking baggy.' },
  { value: 'Loose', label: 'Loose', desc: 'Generous space — airy and laid-back.' },
] as const

type ThighFitValue = typeof OPTIONS[number]['value']
interface Props { value: ThighFitValue | null; onChange: (v: ThighFitValue) => void }

export default function ThighFitSelect({ value, onChange }: Props) {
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
