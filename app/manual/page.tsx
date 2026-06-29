'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useFitQuiz } from '@/lib/useFitQuiz'
import { QUESTIONS } from '@/lib/questions'

import IntroScreen from '@/components/manual/IntroScreen'
import CompletionScreen from '@/components/manual/CompletionScreen'
import QuizProgress from '@/components/quiz/QuizProgress'
import QuizNav from '@/components/quiz/QuizNav'

import HeightDropdown from '@/components/quiz/HeightDropdown'
import WeightInput from '@/components/quiz/WeightInput'
import WaistDropdown from '@/components/quiz/WaistDropdown'
import HipDropdown from '@/components/quiz/HipDropdown'
import WaistFitSelect from '@/components/quiz/WaistFitSelect'
import RiseSelect from '@/components/quiz/RiseSelect'
import ThighFitSelect from '@/components/quiz/ThighFitSelect'
import BrandMultiSelect from '@/components/quiz/BrandMultiSelect'
import BrandSizeEntry from '@/components/quiz/BrandSizeEntry'
import FrustrationSelect from '@/components/quiz/FrustrationSelect'

type Stage = 'intro' | 'quiz'

export default function ManualPage() {
  const [stage, setStage] = useState<Stage>('intro')
  const [direction, setDirection] = useState(1)
  const quiz = useFitQuiz()
  const {
    answers, questionIndex, completed, updateAnswer,
    goNext, goBack, shouldShowBrandSizes,
    getVisibleStepNumber, getVisibleTotal,
  } = quiz

  if (completed) return <CompletionScreen />
  if (stage === 'intro') return <IntroScreen onStart={() => setStage('quiz')} />

  const question = QUESTIONS[questionIndex]
  const stepNum = getVisibleStepNumber()
  const totalSteps = getVisibleTotal()

  function isAnswered(): boolean {
    switch (questionIndex) {
      case 0: return answers.height !== null
      case 1: return true
      case 2: return answers.waist !== null
      case 3: return answers.hips !== null
      case 4: return answers.waistFit !== null
      case 5: return answers.rise !== null
      case 6: return answers.thighFit !== null
      case 7: return true
      case 8: return shouldShowBrandSizes
      case 9: return answers.frustration !== null
      default: return false
    }
  }

  function renderInput() {
    switch (questionIndex) {
      case 0: return <HeightDropdown value={answers.height} onChange={v => updateAnswer('height', v)} />
      case 1: return <WeightInput value={answers.weight} onChange={v => updateAnswer('weight', v)} />
      case 2: return <WaistDropdown value={answers.waist} onChange={v => updateAnswer('waist', v)} />
      case 3: return <HipDropdown value={answers.hips} onChange={v => updateAnswer('hips', v)} />
      case 4: return <WaistFitSelect value={answers.waistFit} onChange={v => updateAnswer('waistFit', v)} />
      case 5: return <RiseSelect value={answers.rise} onChange={v => updateAnswer('rise', v)} />
      case 6: return <ThighFitSelect value={answers.thighFit} onChange={v => updateAnswer('thighFit', v)} />
      case 7: return <BrandMultiSelect value={answers.brands} onChange={v => updateAnswer('brands', v)} />
      case 8: return <BrandSizeEntry brands={answers.brands} value={answers.brandSizes} onChange={v => updateAnswer('brandSizes', v)} />
      case 9: return <FrustrationSelect value={answers.frustration} onChange={v => updateAnswer('frustration', v)} />
      default: return null
    }
  }

  function handleNext() { setDirection(1); goNext() }
  function handleBack() { setDirection(-1); goBack() }

  return (
    <div className="page-shell" style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>

      {/* Sticky progress header */}
      <QuizProgress current={stepNum} total={totalSteps} />

      {/* Scrollable body */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={questionIndex}
            custom={direction}
            initial={{ opacity: 0, x: direction * 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -32 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="page-content mobile-center"
            style={{ padding: '44px 24px 32px' }}
          >
            {/* Question */}
            <div style={{ marginBottom: 36 }}>
              <motion.p
                key={`label-${questionIndex}`}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  fontSize: 10.5, fontWeight: 700,
                  letterSpacing: '0.12em', textTransform: 'uppercase',
                  color: 'var(--accent)', opacity: 0.45,
                  marginBottom: 12,
                }}
              >
                Question {stepNum}
              </motion.p>
              <h2 style={{
                fontSize: 'clamp(28px, 7vw, 36px)',
                fontWeight: 700, lineHeight: 1.15,
                letterSpacing: '-0.025em',
                color: 'var(--text)',
                marginBottom: question.subtitle ? 10 : 0,
              }}>
                {question.title}
              </h2>
              {question.subtitle && (
                <p style={{
                  fontSize: 15, lineHeight: 1.6,
                  color: 'var(--text-muted)', marginTop: 8,
                }}>
                  {question.subtitle}
                </p>
              )}
            </div>

            {/* Input */}
            <div className="page-content" style={{ position: 'relative' }}>
              {renderInput()}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sticky nav footer */}
      <QuizNav
        canGoBack={questionIndex > 0}
        onBack={handleBack}
        onNext={handleNext}
        nextDisabled={!isAnswered()}
        nextLabel={questionIndex === 9 ? 'See my matches' : 'Continue'}
        isOptional={questionIndex === 1}
        onSkip={() => { updateAnswer('weight', null); handleNext() }}
      />
    </div>
  )
}
