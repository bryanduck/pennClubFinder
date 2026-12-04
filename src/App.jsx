import { useEffect, useRef, useState } from 'react'
import { Routes, Route } from 'react-router'
import QuizPage from './pages/QuizPage.jsx'
import SwipePage from './pages/SwipePage.jsx'
import MatchesPage from './pages/MatchesPage.jsx'
import ClubPage from './pages/ClubPage.jsx'
import MatchToast from './components/MatchToast.jsx'
import {
  loadAnswers,
  saveAnswers,
  loadMatches,
  saveMatches,
  loadSeen,
  saveSeen,
} from './lib/storage.js'

export default function App() {
  const [answers, setAnswers] = useState(loadAnswers)
  const [matches, setMatches] = useState(loadMatches)
  const [seen, setSeen] = useState(loadSeen)
  const [toast, setToast] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  function showToast() {
    clearTimeout(toastTimer.current)
    setToast(true)
    toastTimer.current = setTimeout(() => setToast(false), 650)
  }

  function updateMatches(ids) {
    setMatches(ids)
    saveMatches(ids)
  }

  function updateSeen(ids) {
    setSeen(ids)
    saveSeen(ids)
  }

  // New quiz answers mean a fresh deck.
  function completeQuiz(next) {
    setAnswers(next)
    saveAnswers(next)
    updateMatches([])
    updateSeen([])
  }

  function swipe(club, dir) {
    updateSeen([...seen, club.id])
    if (dir > 0 && !matches.includes(club.id)) {
      updateMatches([...matches, club.id])
      showToast()
    }
  }

  function toggleMatch(id) {
    updateMatches(
      matches.includes(id) ? matches.filter((m) => m !== id) : [...matches, id],
    )
  }

  // "Swipe again": keep answers, start the deck over.
  function resetDeck() {
    updateMatches([])
    updateSeen([])
  }

  return (
    <main className="app">
      <Routes>
        <Route
          path="/"
          element={<QuizPage hasAnswers={Boolean(answers)} onComplete={completeQuiz} />}
        />
        <Route
          path="/swipe"
          element={<SwipePage answers={answers} matches={matches} seen={seen} onSwipe={swipe} />}
        />
        <Route
          path="/matches"
          element={<MatchesPage answers={answers} matches={matches} onResetDeck={resetDeck} />}
        />
        <Route
          path="/club/:id"
          element={<ClubPage answers={answers} matches={matches} onToggleMatch={toggleMatch} />}
        />
      </Routes>
      <MatchToast show={toast} />
    </main>
  )
}
