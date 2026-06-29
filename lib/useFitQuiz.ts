'use client'

import { useState } from 'react'
import { FitAnswers } from '@/types/quiz'

const INITIAL_ANSWERS: FitAnswers = {
  height: null,
  weight: null,
  waist: null,
  hips: null,
  waistFit: null,
  rise: null,
  thighFit: null,
  brands: [],
  brandSizes: {},
  frustration: null,
}

export function useFitQuiz() {
  const [answers, setAnswers] = useState<FitAnswers>(INITIAL_ANSWERS)
  const [currentStep, setCurrentStep] = useState(0) // 0 = intro

  // The active question index (0-based, 0 = Q1 height)
  const [questionIndex, setQuestionIndex] = useState(0)

  // True if currently on the completion screen
  const [completed, setCompleted] = useState(false)

  // Determine if Q9 (brandSizes) should be shown — only if brands were selected
  const shouldShowBrandSizes = answers.brands.length > 0

  // Total visible steps: 10 questions, but Q9 may be skipped
  const totalQuestions = shouldShowBrandSizes ? 10 : 9

  function updateAnswer<K extends keyof FitAnswers>(key: K, value: FitAnswers[K]) {
    setAnswers(prev => ({ ...prev, [key]: value }))
  }

  function goNext() {
    // After Q8 (index 7), if no brands selected, jump to Q10 (index 9 in full, but 8 in skip mode)
    if (questionIndex === 7 && !shouldShowBrandSizes) {
      setQuestionIndex(9) // jump to frustration
    } else if (questionIndex === 9) {
      setCompleted(true)
    } else {
      setQuestionIndex(prev => prev + 1)
    }
  }

  function goBack() {
    // Going back from Q10 when brands were skipped should land on Q8
    if (questionIndex === 9 && !shouldShowBrandSizes) {
      setQuestionIndex(7)
    } else if (questionIndex > 0) {
      setQuestionIndex(prev => prev - 1)
    }
  }

  // Progress: visible step number (accounting for skipped Q9)
  function getVisibleStepNumber(): number {
    if (questionIndex < 8) return questionIndex + 1
    if (questionIndex === 8) return 9  // brandSizes
    if (questionIndex === 9) return shouldShowBrandSizes ? 10 : 9
    return questionIndex + 1
  }

  function getVisibleTotal(): number {
    return shouldShowBrandSizes ? 10 : 9
  }

  return {
    answers,
    questionIndex,
    completed,
    updateAnswer,
    goNext,
    goBack,
    shouldShowBrandSizes,
    getVisibleStepNumber,
    getVisibleTotal,
    totalQuestions,
  }
}
