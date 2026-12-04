import { useEffect, useRef } from 'react'
import './QuizStep.css'

export default function QuizStep({ question, index, total, onChoose }) {
  const headingRef = useRef(null)

  // Move focus to the new question so keyboard users aren't stranded.
  useEffect(() => {
    if (index > 0) headingRef.current?.focus()
  }, [index])

  return (
    <section className="panel quiz-step">
      <div className="quiz-step__count">
        Question {index + 1} of {total}
      </div>
      <h2 className="quiz-step__q" ref={headingRef} tabIndex={-1}>
        {question.question}
      </h2>
      <p className="quiz-step__sub">{question.subtitle}</p>
      <div className="quiz-step__opts">
        {question.options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            className="quiz-step__opt"
            onClick={() => onChoose(opt.value)}
          >
            <strong>{opt.label}</strong>
            <span>{opt.hint}</span>
          </button>
        ))}
      </div>
      <div className="quiz-step__dots" aria-hidden="true">
        {Array.from({ length: total }, (_, j) => (
          <i key={j} className={j <= index ? 'on' : ''} />
        ))}
      </div>
    </section>
  )
}
