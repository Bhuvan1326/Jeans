'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useVoiceFlow } from '@/lib/useVoiceFlow'
import { BRANDS } from '@/lib/questions'
import VoiceOrb from '@/components/voice/VoiceOrb'
import VoiceCaption from '@/components/voice/VoiceCaption'
import VoiceCompletion from '@/components/voice/VoiceCompletion'

const ease = [0.16, 1, 0.3, 1] as const

const Q_LABELS = ['Height','Weight','Waist','Hips','Waist fit','Rise','Thigh fit','Brands','Brand sizes','Frustrations']
const STATE_STATUS: Record<string, string> = {
  idle: 'Tap to begin',
  speaking: 'Speaking…',
  listening: 'Your turn',
  processing: 'Got it…',
  done: 'All done',
}

export default function VoicePage() {
  const flow = useVoiceFlow()
  const {
    answers, voiceState, questionIndex, completed, caption,
    speak, listen, updateAnswer,
    setQuestionIndex, setCompleted,
    checkSupport, isSupported,
    parseHeight, parseNumber, isSkip,
    fuzzyMatch, parseBrands, parseFrustration,
  } = flow

  const [started, setStarted] = useState(false)
  const [hint, setHint] = useState('')
  const [brandQueue, setBrandQueue] = useState<string[]>([])
  const [brandIndex, setBrandIndex] = useState(0)
  const runningRef = useRef(false)
  const answersRef = useRef(answers)
  useEffect(() => { answersRef.current = answers }, [answers])
  useEffect(() => { checkSupport() }, [checkSupport])

  const runQuestion = useCallback(async (qIdx: number, currentAnswers: typeof answers) => {
    async function askAndListen(
      prompt: string,
      parse: (t: string) => unknown,
      retry?: string,
    ): Promise<unknown> {
      await speak(prompt)
      try {
        const t = await listen()
        const r = parse(t)
        if (r !== null && r !== undefined) return r
        await speak(retry ?? `Sorry, I didn't quite catch that. ${prompt}`)
        const t2 = await listen()
        return parse(t2)
      } catch { return null }
    }

    switch (qIdx) {
      case 0:
        setHint("Say your height — like 'five foot six'")
        { const h = await askAndListen("Hi! I'm your Jackie Jeans fit guide. Let's find your perfect pair. First — what's your height?", parseHeight, "What's your height? Say something like 'five six' or 'five foot six'.")
        if (h) updateAnswer('height', h as string)
        setQuestionIndex(1) }
        break
      case 1:
        setHint("Say your weight, or say 'skip'")
        await speak("Got it. And your weight — totally optional, it helps calibrate the fit. Say skip if you'd prefer not to share.")
        try { const t = await listen(); if (isSkip(t)) updateAnswer('weight', null); else { const w = parseNumber(t); updateAnswer('weight', w) } } catch {}
        setQuestionIndex(2)
        break
      case 2:
        setHint("Say your waist size in inches — like 'thirty'")
        { const w = await askAndListen("What's your waist measurement in inches — that's the narrowest point?", parseNumber, "What's your waist in inches?")
        if (w) updateAnswer('waist', w as number)
        setQuestionIndex(3) }
        break
      case 3:
        setHint("Say your hip measurement in inches")
        { const h = await askAndListen("And your hips at the fullest point, in inches?", parseNumber, "Your hip measurement in inches?")
        if (h) updateAnswer('hips', h as number)
        setQuestionIndex(4) }
        break
      case 4:
        setHint("Say 'snug', 'slightly relaxed', or 'relaxed'")
        { const opts = ['Snug','Slightly Relaxed','Relaxed'] as const
        const wf = await askAndListen("How do you like jeans to fit at the waist — snug, slightly relaxed, or relaxed?", t => fuzzyMatch(t, [...opts]), "Snug, slightly relaxed, or relaxed?")
        if (wf) updateAnswer('waistFit', wf as typeof opts[number])
        setQuestionIndex(5) }
        break
      case 5:
        setHint("Say 'high rise', 'mid rise', or 'low rise'")
        { const rOpts = ['High Rise','Mid Rise','Low Rise'] as const
        const r = await askAndListen("Where should the waistband sit — high rise, mid rise, or low rise?", t => fuzzyMatch(t, [...rOpts]), "High rise, mid rise, or low rise?")
        if (r) updateAnswer('rise', r as typeof rOpts[number])
        setQuestionIndex(6) }
        break
      case 6:
        setHint("Say 'fitted', 'relaxed', or 'loose'")
        { const tOpts = ['Fitted','Relaxed','Loose'] as const
        const tf = await askAndListen("And through the thighs — fitted, relaxed, or loose?", t => fuzzyMatch(t, [...tOpts]), "Fitted, relaxed, or loose?")
        if (tf) updateAnswer('thighFit', tf as typeof tOpts[number])
        setQuestionIndex(7) }
        break
      case 7:
        setHint("Name any brands you've worn, then say 'done'")
        await speak(`Which denim brands have you bought before? I'll read a list — say the ones you've tried. ${BRANDS.join(', ')}. Say done when finished.`)
        try {
          const t = await listen()
          const found = parseBrands(t)
          updateAnswer('brands', found)
          if (found.length > 0) {
            await speak(`Got it — ${found.slice(0,3).join(', ')}${found.length > 3 ? ' and more' : ''}.`)
            setQuestionIndex(8); setBrandQueue(found); setBrandIndex(0)
          } else {
            await speak("No problem — skipping brand sizes.")
            setQuestionIndex(9)
          }
        } catch { setQuestionIndex(9) }
        break
      case 8: break
      case 9:
        setHint("Name your biggest frustration")
        { const fOpts = ['Waist gap','Hip tightness','Wrong length','Thigh fit','Rise','Other'] as const
        await speak("Last one — what's your biggest frustration when buying jeans? Waist gap, hip tightness, wrong length, thigh fit, rise issues, or something else?")
        try {
          const t = await listen()
          const fr = fuzzyMatch(t, [...fOpts]) ?? parseFrustration(t)
          updateAnswer('frustration', fr ?? 'Other')
        } catch {}
        await speak("Amazing — I've got everything I need. Sending you to Jackie Jeans now!")
        setCompleted(true) }
        break
    }
  }, [speak, listen, parseHeight, parseNumber, isSkip, fuzzyMatch, parseBrands, parseFrustration, updateAnswer, setQuestionIndex, setCompleted])

  useEffect(() => {
    if (questionIndex !== 8 || !started || brandQueue.length === 0) return
    if (brandIndex >= brandQueue.length) { setQuestionIndex(9); return }
    const brand = brandQueue[brandIndex]
    setHint(`Say your size in ${brand}`)
    const run = async () => {
      await speak(`What size did you usually buy in ${brand}?`)
      try { const t = await listen(); updateAnswer('brandSizes', { ...answersRef.current.brandSizes, [brand]: t }) } catch {}
      setBrandIndex(p => p + 1)
    }
    run()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionIndex, brandIndex, started])

  useEffect(() => {
    if (!started || questionIndex < 0 || questionIndex === 8 || completed) return
    if (runningRef.current) return
    runningRef.current = true
    runQuestion(questionIndex, answersRef.current).finally(() => { runningRef.current = false })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionIndex, started])

  if (completed) return <VoiceCompletion />

  if (isSupported === false) {
    return (
      <div className="page-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh', padding: '0 24px', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="page-content mobile-center"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div style={{ fontSize: 52, marginBottom: 28 }}>🎙️</div>
          <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', color: 'var(--text)', marginBottom: 14 }}>
            Voice isn&apos;t supported here
          </h2>
          <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--text-muted)', maxWidth: 290, marginBottom: 36 }}>
            Try Chrome on Android or desktop for the full voice experience.
          </p>
          <a href="/manual" className="btn-cta" style={{ textDecoration: 'none', maxWidth: 280 }}>
            Take the manual quiz →
          </a>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="page-shell" style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>

      {/* Header */}
      <div className="quiz-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a
          href="/"
          style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 5, minHeight: 44, minWidth: 44 }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9 2L4 7l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back
        </a>

        <AnimatePresence mode="wait">
          {questionIndex >= 0 && (
            <motion.div
              key={questionIndex}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.2 }}
              style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', opacity: 0.5 }}
            >
              {Q_LABELS[questionIndex] ?? ''}
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 44, textAlign: 'right' }}>
          {questionIndex >= 0 ? `${questionIndex + 1} / 10` : ''}
        </div>
      </div>

      {/* Orb section */}
      <div className="page-content mobile-center" style={{
        flex: 1,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '24px 24px 16px',
        gap: 20,
        width: '100%',
      }}>
        {/* Pre-start headline */}
        <AnimatePresence>
          {!started && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease }}
              style={{ textAlign: 'center' }}
            >
              <h1 style={{ fontSize: 'clamp(28px, 7vw, 34px)', fontWeight: 700, letterSpacing: '-0.025em', color: 'var(--text)', marginBottom: 10 }}>
                Your AI fit guide.
              </h1>
              <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--text-muted)', maxWidth: 270, margin: '0 auto' }}>
                I&apos;ll ask 10 questions and find jeans that actually fit you.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Orb */}
        <VoiceOrb state={started ? voiceState : 'idle'} onStart={() => { setStarted(true); setQuestionIndex(0) }} />

        {/* Status */}
        <AnimatePresence mode="wait">
          <motion.div
            key={started ? voiceState : 'pre'}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            style={{ textAlign: 'center' }}
          >
            <p style={{ fontSize: 15, fontWeight: 500, color: 'var(--accent)', marginBottom: 5 }}>
              {started ? STATE_STATUS[voiceState] : 'Tap the orb to begin'}
            </p>
            {started && voiceState === 'listening' && hint && (
              <p style={{ fontSize: 12, color: 'var(--text-subtle)' }}>{hint}</p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Repeat hint */}
        {started && (
          <p style={{ fontSize: 11, color: 'var(--text-subtle)', opacity: 0.55, textAlign: 'center' }}>
            Say &ldquo;repeat&rdquo; to hear the question again
          </p>
        )}
      </div>

      {/* Captions */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '0 20px', maxHeight: 200, overflowY: 'auto' }}>
        <VoiceCaption captions={caption} />
      </div>

      {/* Switch to manual */}
      <div style={{
        textAlign: 'center',
        padding: '16px 24px',
        paddingBottom: 'max(20px, env(safe-area-inset-bottom, 20px))',
      }}>
        <a href="/manual" style={{ fontSize: 13, color: 'var(--text-subtle)', textDecoration: 'none' }}>
          Prefer to type?{' '}
          <span style={{ color: 'var(--accent)', fontWeight: 500 }}>Switch to manual →</span>
        </a>
      </div>
    </div>
  )
}
