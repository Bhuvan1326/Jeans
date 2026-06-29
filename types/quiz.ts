export interface FitAnswers {
  height: string | null
  weight: number | null
  waist: number | null
  hips: number | null
  waistFit: 'Snug' | 'Slightly Relaxed' | 'Relaxed' | null
  rise: 'High Rise' | 'Mid Rise' | 'Low Rise' | null
  thighFit: 'Fitted' | 'Relaxed' | 'Loose' | null
  brands: string[]
  brandSizes: Record<string, string>
  frustration: string | null
}

export type QuestionKey = keyof FitAnswers

export interface QuizQuestion {
  id: QuestionKey
  title: string
  subtitle?: string
  optional?: boolean
}
