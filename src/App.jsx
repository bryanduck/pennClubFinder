import { BrowserRouter, Routes, Route } from 'react-router'
import QuizPage from './pages/QuizPage.jsx'
import SwipePage from './pages/SwipePage.jsx'
import MatchesPage from './pages/MatchesPage.jsx'
import ClubPage from './pages/ClubPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <main className="app">
        <Routes>
          <Route path="/" element={<QuizPage />} />
          <Route path="/swipe" element={<SwipePage />} />
          <Route path="/matches" element={<MatchesPage />} />
          <Route path="/club/:id" element={<ClubPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}
