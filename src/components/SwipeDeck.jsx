import { useCallback, useEffect, useRef, useState } from 'react'
import ClubCard from './ClubCard.jsx'
import './SwipeDeck.css'

const THRESHOLD = 100
const FLING_MS = 340

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

// Shows the top card plus the next one behind it. Calls onSwipe(club, dir)
// with dir 1 (join) or -1 (pass) once the fling animation finishes.
export default function SwipeDeck({ cards, onSwipe }) {
  const [dx, setDx] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [leaving, setLeaving] = useState(0)
  const startX = useRef(0)
  const timer = useRef(null)

  const top = cards[0]
  const next = cards[1]

  useEffect(() => () => clearTimeout(timer.current), [])

  const fling = useCallback(
    (dir) => {
      if (!top || leaving) return
      setLeaving(dir)
      setDragging(false)
      timer.current = setTimeout(
        () => {
          setLeaving(0)
          setDx(0)
          onSwipe(top, dir)
        },
        prefersReducedMotion() ? 0 : FLING_MS,
      )
    },
    [top, leaving, onSwipe],
  )

  useEffect(() => {
    function onKey(e) {
      if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return
      if (e.key === 'ArrowRight') fling(1)
      else if (e.key === 'ArrowLeft') fling(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fling])

  function onPointerDown(e) {
    if (leaving) return
    startX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
    setDx(0)
    setDragging(true)
  }

  function onPointerMove(e) {
    if (!dragging) return
    setDx(e.clientX - startX.current)
  }

  function onPointerEnd() {
    if (!dragging) return
    setDragging(false)
    if (Math.abs(dx) > THRESHOLD) fling(Math.sign(dx))
    else setDx(0)
  }

  if (!top) return null

  let transform = `translateX(${dx}px) rotate(${dx / 18}deg)`
  let transition = dragging ? 'none' : 'transform .25s'
  if (leaving) {
    transform = `translateX(${leaving * 560}px) rotate(${leaving * 24}deg)`
    transition = 'transform .35s ease-in'
  }

  return (
    <div className="swipe-deck">
      <div className="swipe-deck__stack">
        {next && (
          <ClubCard
            key={next.id}
            club={next}
            score={next.score}
            className="swipe-deck__card swipe-deck__card--back"
            aria-hidden="true"
          />
        )}
        <ClubCard
          key={top.id}
          club={top}
          score={top.score}
          className="swipe-deck__card"
          style={{ transform, transition }}
          stampYes={leaving ? (leaving > 0 ? 1 : 0) : Math.max(0, dx / THRESHOLD)}
          stampNo={leaving ? (leaving < 0 ? 1 : 0) : Math.max(0, -dx / THRESHOLD)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
        />
      </div>
      <div className="swipe-deck__actions">
        <button
          type="button"
          className="swipe-deck__btn swipe-deck__btn--no"
          aria-label={`Pass on ${top.name}`}
          onClick={() => fling(-1)}
        >
          ✕
        </button>
        <button
          type="button"
          className="swipe-deck__btn swipe-deck__btn--yes"
          aria-label={`Join ${top.name}`}
          onClick={() => fling(1)}
        >
          ♥
        </button>
      </div>
    </div>
  )
}
