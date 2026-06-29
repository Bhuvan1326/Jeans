'use client'

import { getWaistOptions } from '@/lib/questions'

interface Props { value: number | null; onChange: (v: number) => void }

export default function WaistDropdown({ value, onChange }: Props) {
  return (
    <div className="select-wrapper">
      <select
        value={value ?? ''}
        onChange={e => onChange(parseInt(e.target.value))}
        className={`premium-select${value ? ' has-value' : ''}`}
        aria-label="Select waist measurement"
        style={{ color: value ? 'var(--text)' : 'var(--text-subtle)' }}
      >
        <option value="" disabled>Select waist size</option>
        {getWaistOptions().map(w => <option key={w} value={w}>{w}&quot;</option>)}
      </select>
      <div className="select-arrow">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M5 7.5L9 11.5L13 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  )
}
