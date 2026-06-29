'use client'

import { getHeightOptions } from '@/lib/questions'

interface Props { value: string | null; onChange: (v: string) => void }

export default function HeightDropdown({ value, onChange }: Props) {
  return (
    <div className="select-wrapper">
      <select
        value={value ?? ''}
        onChange={e => onChange(e.target.value)}
        className={`premium-select${value ? ' has-value' : ''}`}
        aria-label="Select your height"
        style={{ color: value ? 'var(--text)' : 'var(--text-subtle)' }}
      >
        <option value="" disabled>Select height</option>
        {getHeightOptions().map(h => <option key={h} value={h}>{h}</option>)}
      </select>
      <div className="select-arrow">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M5 7.5L9 11.5L13 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  )
}
