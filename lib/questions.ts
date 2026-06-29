import { QuizQuestion } from '@/types/quiz'

export const QUESTIONS: QuizQuestion[] = [
  { id: 'height',    title: "What's your height?", subtitle: "We use this to match inseam length." },
  { id: 'weight',    title: "What's your weight?", subtitle: "Optional — helps us calibrate the fit.", optional: true },
  { id: 'waist',     title: "What's your waist measurement?", subtitle: "Measure at the narrowest point, in inches." },
  { id: 'hips',      title: "What's your hip measurement?", subtitle: "Measure at the fullest point, in inches." },
  { id: 'waistFit',  title: "How do you like jeans to fit at the waist?" },
  { id: 'rise',      title: "Where should the waistband sit?" },
  { id: 'thighFit',  title: "How do you like the fit through the thighs?" },
  { id: 'brands',    title: "Which brands have you bought jeans from?", subtitle: "Select all that apply." },
  { id: 'brandSizes', title: "What size did you usually buy?" },
  { id: 'frustration', title: "What's your biggest frustration when buying jeans?" },
]

export const BRANDS = [
  "Levi's", "Wrangler", "Lee", "Gap", "H&M", "Zara", "ASOS", "Madewell",
  "AG Jeans", "7 For All Mankind", "Frame", "Citizens of Humanity",
  "Topshop", "Lucky Brand", "Good American", "Paige", "Everlane",
  "Uniqlo", "American Eagle",
]

export const FRUSTRATION_OPTIONS = [
  { value: 'Waist gap', label: 'Waist gap', emoji: '↕️' },
  { value: 'Hip tightness', label: 'Hip tightness', emoji: '↔️' },
  { value: 'Wrong length', label: 'Wrong length', emoji: '📏' },
  { value: 'Thigh fit', label: 'Thigh fit', emoji: '🦵' },
  { value: 'Rise', label: 'Rise issues', emoji: '⬆️' },
  { value: 'Other', label: 'Something else', emoji: '✦' },
]

// Generate height options from 4'10" to 6'2"
export function getHeightOptions(): string[] {
  const heights: string[] = []
  for (let totalInches = 58; totalInches <= 74; totalInches++) {
    const feet = Math.floor(totalInches / 12)
    const inches = totalInches % 12
    heights.push(`${feet}'${inches}"`)
  }
  return heights
}

// Generate waist options 24" to 52"
export function getWaistOptions(): number[] {
  return Array.from({ length: 29 }, (_, i) => i + 24)
}

// Generate hip options 32" to 60"
export function getHipOptions(): number[] {
  return Array.from({ length: 29 }, (_, i) => i + 32)
}
