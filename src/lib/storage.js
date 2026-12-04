// localStorage helpers. Every call is wrapped so the app still works
// when storage is unavailable (private mode, blocked cookies, etc).
const ANSWERS_KEY = 'clubswipe:answers'
const MATCHES_KEY = 'clubswipe:matches'
const SEEN_KEY = 'clubswipe:seen'

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage unavailable; ignore.
  }
}

function remove(key) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Storage unavailable; ignore.
  }
}

// Answers: { size, vibe, apply } or null.
export function loadAnswers() {
  const answers = read(ANSWERS_KEY, null)
  // Answers from the old hours-based quiz don't fit the current one.
  return answers && answers.size && answers.vibe && answers.apply ? answers : null
}

export function saveAnswers(answers) {
  write(ANSWERS_KEY, answers)
}

// Matches: array of club ids.
export function loadMatches() {
  const matches = read(MATCHES_KEY, [])
  return Array.isArray(matches) ? matches : []
}

export function saveMatches(ids) {
  write(MATCHES_KEY, ids)
}

// Seen: array of club ids already swiped (either direction), so the
// deck picks up where it left off after a refresh.
export function loadSeen() {
  const seen = read(SEEN_KEY, [])
  return Array.isArray(seen) ? seen : []
}

export function saveSeen(ids) {
  write(SEEN_KEY, ids)
}

export function resetAll() {
  remove(ANSWERS_KEY)
  remove(MATCHES_KEY)
  remove(SEEN_KEY)
}
