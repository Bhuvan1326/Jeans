'use client'

import { useState, useRef, useCallback } from 'react'
import { FitAnswers } from '@/types/quiz'
import { BRANDS, FRUSTRATION_OPTIONS } from './questions'

export type VoiceState = 'idle' | 'speaking' | 'listening' | 'processing' | 'done'

const INITIAL_ANSWERS: FitAnswers = {
  height: null, weight: null, waist: null, hips: null,
  waistFit: null, rise: null, thighFit: null,
  brands: [], brandSizes: {}, frustration: null,
}

// Parse spoken height to formatted string
function parseHeight(text: string): string | null {
  const t = text.toLowerCase().replace(/['']/g, "'").replace(/["]/g, '"')
  // "five foot six", "five six", "5'6", "5 6", "5 foot 6 inches"
  const numWords: Record<string, number> = {
    zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12
  }
  const replaceWords = (s: string) => s.replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/g, m => String(numWords[m]))
  const cleaned = replaceWords(t).replace(/foot|feet|and/g, '').replace(/inches?/g, '').trim()
  const m = cleaned.match(/(\d)'?\s*(\d+)?/) || cleaned.match(/(\d)\s+(\d+)/)
  if (m) {
    const feet = parseInt(m[1])
    const inches = m[2] ? parseInt(m[2]) : 0
    if (feet >= 4 && feet <= 7 && inches >= 0 && inches <= 11) return `${feet}'${inches}"`
  }
  return null
}

// Parse spoken number to integer
function parseNumber(text: string): number | null {
  const numWords: Record<string, number> = {
    zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,
    eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,
    eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,
    seventy:70,eighty:80,ninety:90,hundred:100
  }
  const t = text.toLowerCase().replace(/pounds?|lbs?|inches?|"/g, '').trim()
  if (/^\d+/.test(t)) return parseInt(t)
  // Handle compound numbers like "one forty"
  const words = t.split(/\s+/)
  if (words.length === 2 && numWords[words[0]] && numWords[words[1]]) {
    return numWords[words[0]] * 10 + numWords[words[1]]
  }
  if (words.length === 1 && numWords[words[0]] !== undefined) return numWords[words[0]]
  // "thirty two" → 32
  if (words.length === 2) {
    const a = numWords[words[0]], b = numWords[words[1]]
    if (a !== undefined && b !== undefined) return a + b
  }
  return null
}

function isSkip(text: string): boolean {
  return /\b(skip|pass|no|none|rather not|prefer not)\b/.test(text.toLowerCase())
}

function fuzzyMatch<T extends string>(text: string, options: T[]): T | null {
  const t = text.toLowerCase()
  for (const opt of options) {
    if (t.includes(opt.toLowerCase())) return opt
    if (opt.toLowerCase().split(' ').some(w => t.includes(w))) return opt
  }
  return null
}

function parseBrands(text: string): string[] {
  const t = text.toLowerCase()
  return BRANDS.filter(brand => t.includes(brand.toLowerCase().replace(/'/g, '')))
}

function parseFrustration(text: string): string | null {
  const t = text.toLowerCase()
  if (t.includes('waist') && (t.includes('gap') || t.includes('big') || t.includes('loose'))) return 'Waist gap'
  if (t.includes('hip') || t.includes('tight')) return 'Hip tightness'
  if (t.includes('length') || t.includes('long') || t.includes('short')) return 'Wrong length'
  if (t.includes('thigh')) return 'Thigh fit'
  if (t.includes('rise')) return 'Rise'
  return 'Other'
}

export function useVoiceFlow() {
  const [answers, setAnswers] = useState<FitAnswers>(INITIAL_ANSWERS)
  const [voiceState, setVoiceState] = useState<VoiceState>('idle')
  const [questionIndex, setQuestionIndex] = useState(-1) // -1 = not started
  const [completed, setCompleted] = useState(false)
  const [caption, setCaption] = useState<{ speaker: 'ai' | 'user', text: string }[]>([])
  const [retryCount, setRetryCount] = useState(0)
  const [pendingBrandIndex, setPendingBrandIndex] = useState(0)
  const [isSupported, setIsSupported] = useState<boolean | null>(null)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null)
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null)

  const addCaption = useCallback((speaker: 'ai' | 'user', text: string) => {
    setCaption(prev => [...prev.slice(-4), { speaker, text }])
  }, [])

  const speak = useCallback((text: string): Promise<void> => {
    return new Promise(resolve => {
      if (typeof window === 'undefined' || !window.speechSynthesis) { resolve(); return }
      window.speechSynthesis.cancel()
      const utt = new SpeechSynthesisUtterance(text)
      utt.rate = 0.95
      utt.pitch = 1.0
      utt.volume = 1
      synthRef.current = utt
      setVoiceState('speaking')
      addCaption('ai', text)
      utt.onend = () => { setVoiceState('idle'); resolve() }
      utt.onerror = () => { setVoiceState('idle'); resolve() }
      window.speechSynthesis.speak(utt)
    })
  }, [addCaption])

  const listen = useCallback((): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (typeof window === 'undefined') { reject('no window'); return }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const SpeechRec = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      if (!SpeechRec) { reject('not supported'); return }

      const rec = new SpeechRec()
      rec.continuous = false
      rec.interimResults = false
      rec.lang = 'en-US'
      recognitionRef.current = rec
      setVoiceState('listening')

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      rec.onresult = (e: any) => {
        const transcript = e.results[0][0].transcript
        addCaption('user', transcript)
        setVoiceState('processing')
        resolve(transcript)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      rec.onerror = (e: any) => { setVoiceState('idle'); reject(e.error) }
      rec.onend = () => { if (voiceState === 'listening') setVoiceState('idle') }
      rec.start()
    })
  }, [addCaption, voiceState])

  const updateAnswer = useCallback(<K extends keyof FitAnswers>(key: K, value: FitAnswers[K]) => {
    setAnswers(prev => ({ ...prev, [key]: value }))
  }, [])

  const checkSupport = useCallback(() => {
    if (typeof window === 'undefined') { setIsSupported(false); return false }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRec = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    const supported = !!SpeechRec && !!window.speechSynthesis
    setIsSupported(supported)
    return supported
  }, [])

  return {
    answers,
    voiceState,
    questionIndex,
    completed,
    caption,
    retryCount,
    pendingBrandIndex,
    isSupported,
    speak,
    listen,
    updateAnswer,
    setQuestionIndex,
    setCompleted,
    setRetryCount,
    setPendingBrandIndex,
    setIsSupported,
    checkSupport,
    parseHeight,
    parseNumber,
    isSkip,
    fuzzyMatch,
    parseBrands,
    parseFrustration,
  }
}
