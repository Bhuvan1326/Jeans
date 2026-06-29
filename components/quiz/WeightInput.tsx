'use client'

interface Props { value: number | null; onChange: (v: number | null) => void }

export default function WeightInput({ value, onChange }: Props) {
  return (
    <div>
      <div style={{ position: 'relative' }}>
        <input
          type="number"
          placeholder="e.g. 140"
          value={value ?? ''}
          onChange={e => { const n = parseInt(e.target.value); onChange(isNaN(n) ? null : n) }}
          className={`premium-text-input${value !== null ? ' has-value' : ''}`}
          style={{ paddingRight: 56 }}
          aria-label="Your weight in pounds"
          inputMode="numeric"
        />
        <span style={{
          position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)',
          fontSize: 13, fontWeight: 500, color: 'var(--text-subtle)', pointerEvents: 'none',
          letterSpacing: '0.02em',
        }}>lbs</span>
      </div>
      <p style={{
        marginTop: 10, fontSize: 13, color: 'var(--text-subtle)',
        lineHeight: 1.5, paddingLeft: 4,
      }}>
        Optional — helps fine-tune your fit.
      </p>
    </div>
  )
}
