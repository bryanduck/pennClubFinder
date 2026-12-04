import { useEffect, useMemo, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router'
import QuizPage from './pages/QuizPage.jsx'
import SwipePage from './pages/SwipePage.jsx'
import MatchesPage from './pages/MatchesPage.jsx'
import ClubPage from './pages/ClubPage.jsx'
import BrowsePage from './pages/BrowsePage.jsx'
import NavBar from './components/NavBar.jsx'
import ApiGate from './components/ApiGate.jsx'
import { fetchClubs, fetchMatches } from './lib/api.js'
import {
  loadAnswers,
  saveAnswers,
  loadMatches,
  saveMatches,
  loadSeen,
  saveSeen,
  resetAll,
} from './lib/storage.js'

// Combine several load states: any error wins, then any loading.
function combine(...statuses) {
  if (statuses.includes('error')) return 'error'
  if (statuses.includes('loading')) return 'loading'
  return 'ready'
}

export default function App() {
  const navigate = useNavigate()
  const [answers, setAnswers] = useState(loadAnswers)
  const [matches, setMatches] = useState(loadMatches)
  const [seen, setSeen] = useState(loadSeen)
  const [quizKey, setQuizKey] = useState(0)

  // Data from the Python API. `attempt` bumps to retry after an error.
  const [attempt, setAttempt] = useState(0)
  const [clubsResult, setClubsResult] = useState({ attempt: -1, clubs: null, error: false })
  const [ranking, setRanking] = useState({ key: null, results: null, error: false })
  const answersKey = answers ? JSON.stringify(answers) + attempt : null

  useEffect(() => {
    const ctrl = new AbortController()
    fetchClubs(ctrl.signal)
      .then((clubs) => setClubsResult({ attempt, clubs, error: false }))
      .catch((err) => {
        if (!ctrl.signal.aborted) setClubsResult({ attempt, clubs: null, error: true })
        if (err.name !== 'AbortError') console.error(err)
      })
    return () => ctrl.abort()
  }, [attempt])

  useEffect(() => {
    if (!answers) return
    const ctrl = new AbortController()
    fetchMatches(answers, ctrl.signal)
      .then((results) => setRanking({ key: answersKey, results, error: false }))
      .catch((err) => {
        if (!ctrl.signal.aborted) setRanking({ key: answersKey, results: null, error: true })
        if (err.name !== 'AbortError') console.error(err)
      })
    return () => ctrl.abort()
  }, [answers, answersKey])

  const clubs = clubsResult.clubs
  const clubById = useMemo(() => new Map((clubs ?? []).map((c) => [c.id, c])), [clubs])
  const rankingReady = ranking.key === answersKey && !ranking.error ? ranking.results : null
  const scores = useMemo(
    () => (rankingReady ? new Map(rankingReady.map((r) => [r.id, r.score])) : null),
    [rankingReady],
  )
  const ranked = useMemo(
    () =>
      rankingReady && clubs
        ? rankingReady.filter((r) => clubById.has(r.id)).map((r) => ({ ...clubById.get(r.id), score: r.score }))
        : null,
    [rankingReady, clubs, clubById],
  )

  const clubsStatus = clubsResult.error && clubsResult.attempt === attempt ? 'error' : clubs ? 'ready' : 'loading'
  const rankStatus = !answers
    ? 'ready'
    : ranking.key !== answersKey
      ? 'loading'
      : ranking.error
        ? 'error'
        : 'ready'
  const status = combine(clubsStatus, rankStatus)
  const retry = () => setAttempt((a) => a + 1)

  // Ignore saved ids for clubs the API doesn't know (e.g. old sample clubs).
  const knownMatches = clubs ? matches.filter((id) => clubById.has(id)) : matches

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

  function startOver() {
    resetAll()
    setAnswers(null)
    setMatches([])
    setSeen([])
    setQuizKey((k) => k + 1)
    navigate('/')
  }

  return (
    <>
      <NavBar matchCount={knownMatches.length} onStartOver={startOver} />
      <main className="app">
        <Routes>
          <Route
            path="/"
            element={<QuizPage key={quizKey} hasAnswers={Boolean(answers)} onComplete={completeQuiz} />}
          />
          <Route
            path="/swipe"
            element={
              <ApiGate status={status} onRetry={retry}>
                <SwipePage answers={answers} ranked={ranked} matches={knownMatches} seen={seen} onSwipe={swipe} />
              </ApiGate>
            }
          />
          <Route
            path="/matches"
            element={
              <ApiGate status={status} onRetry={retry}>
                <MatchesPage clubById={clubById} scores={scores} matches={knownMatches} onResetDeck={resetDeck} />
              </ApiGate>
            }
          />
          <Route
            path="/browse"
            element={
              <ApiGate status={clubsStatus} onRetry={retry}>
                <BrowsePage clubs={clubs} matches={knownMatches} />
              </ApiGate>
            }
          />
          <Route
            path="/club/:id"
            element={
              <ApiGate status={status} onRetry={retry}>
                <ClubPage clubById={clubById} scores={scores} matches={knownMatches} onToggleMatch={toggleMatch} />
              </ApiGate>
            }
          />
        </Routes>
      </main>
    </>
  )
}
