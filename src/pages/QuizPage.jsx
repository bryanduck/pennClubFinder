import { useState } from 'react'
import { useNavigate } from 'react-router'
import QuizStep from '../components/QuizStep.jsx'
import { QUESTIONS } from '../data/questions.js'
import './QuizPage.css'

export default function QuizPage({ hasAnswers, onComplete }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState({})
  const question = QUESTIONS[step]

  function back() {
    setStep(step - 1)
  }

  function choose(value) {
    const next = { ...draft, [question.key]: value }
    setDraft(next)
    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1)
    } else {
      onComplete(next)
      navigate('/swipe')
    }
  }

  return (
    <>
      {hasAnswers && step === 0 && (
        <button type="button" className="quiz-continue" onClick={() => navigate('/swipe')}>
          Continue swiping →
        </button>
      )}
      <QuizStep
        key={step}
        question={question}
        index={step}
        total={QUESTIONS.length}
        value={draft[question.key]}
        onChoose={choose}
        onBack={back}
      />
    </>
  )
}
