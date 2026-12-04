// Client for the ClubSwipe Python API (backend/main.py).
// In dev, Vite proxies /api to the FastAPI server (see vite.config.js).
// Set VITE_API_URL to point at an API hosted elsewhere.
const BASE = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

async function request(path, options = {}) {
  const res = await fetch(`${BASE}/api${path}`, options)
  if (!res.ok) throw new Error(`API ${path} failed with ${res.status}`)
  return res.json()
}

// Every club, with its browse group and display fields.
export function fetchClubs(signal) {
  return request('/clubs', { signal })
}

// Ranked [{ id, score }] for a set of quiz answers, best match first.
export async function fetchMatches(answers, signal) {
  const data = await request('/match', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(answers),
    signal,
  })
  return data.results
}
