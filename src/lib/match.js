// Scoring logic copied from reference/demo.html.
const HOURS_BUCKET = { light: 0, mid: 1, heavy: 2 }

function bucket(hours) {
  if (hours <= 3) return 0
  if (hours <= 7) return 1
  return 2
}

// Returns a match score between 41 and 99.
export function scoreClub(club, answers) {
  let score = 0

  if (club.tags[0] === answers.vibe) score += 50
  else if (club.tags.includes(answers.vibe)) score += 38
  else score += 12

  const diff = Math.abs(bucket(club.hoursPerWeek) - HOURS_BUCKET[answers.hours])
  score += diff === 0 ? 30 : diff === 1 ? 16 : 4

  if (!club.applicationRequired || answers.apply === 'yes') score += 19

  return Math.max(41, Math.min(99, score))
}

// Returns clubs with a `score` field, best match first.
export function rankClubs(clubs, answers) {
  return clubs
    .map((club) => ({ ...club, score: scoreClub(club, answers) }))
    .sort((a, b) => b.score - a.score)
}
