import { useEffect, useRef, useState } from 'react'
import './QuizStep.css'

// One quiz question. Single-choice questions advance on click;
// multi-choice questions (question.multi = max picks) use a Continue button.
export default function QuizStep({ question, index, total, value, onChoose, onBack }) {
  const headingRef = useRef(null)
  const [picked, setPicked] = useState(() => (Array.isArray(value) ? value : []))
  const max = question.multi

  // Move focus to the new question so keyboard users aren't stranded.
  useEffect(() => {
    if (index > 0) headingRef.current?.focus()
  }, [index])

  function toggle(v) {
    setPicked((cur) => {
      if (cur.includes(v)) return cur.filter((x) => x !== v)
      return cur.length < max ? [...cur, v] : cur
    })
  }

  return (
    <section className="panel quiz-step">
      <div className="quiz-step__dots" aria-hidden="true">
        {Array.from({ length: total }, (_, j) => (
          <i key={j} className={j <= index ? 'on' : ''} />
        ))}
      </div>
      <div className="quiz-step__top">
        {index > 0 ? (
          <button type="button" className="quiz-step__back" onClick={onBack}>
            ← Back
          </button>
        ) : (
          <span />
        )}
        <span className="quiz-step__count">
          {index + 1} of {total}
        </span>
      </div>
      <h2 className="quiz-step__q" ref={headingRef} tabIndex={-1}>
        {question.question}
      </h2>
      <p className="quiz-step__sub">{question.subtitle}</p>

      {max ? (
        <>
          <div className="quiz-step__chips" role="group" aria-label={question.question}>
            {question.options.map((opt) => {
              const on = picked.includes(opt.value)
              const full = !on && picked.length >= max
              return (
                <button
                  key={opt.value}
                  type="button"
                  className={`quiz-step__chip${on ? ' quiz-step__chip--on' : ''}`}
                  aria-pressed={on}
                  disabled={full}
                  onClick={() => toggle(opt.value)}
                >
                  {on && <span aria-hidden="true">✓ </span>}
                  {opt.label}
                </button>
              )
            })}
          </div>
          <button
            type="button"
            className="btn btn--primary quiz-step__next"
            disabled={picked.length === 0}
            onClick={() => onChoose(picked)}
          >
            {picked.length === 0 ? 'Pick at least one' : `Continue (${picked.length} of ${max})`}
          </button>
        </>
      ) : (
        <div className="quiz-step__opts">
          {question.options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`quiz-step__opt${value === opt.value ? ' quiz-step__opt--on' : ''}`}
              onClick={() => onChoose(opt.value)}
            >
              <strong>{opt.label}</strong>
              {opt.hint && <span>{opt.hint}</span>}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
