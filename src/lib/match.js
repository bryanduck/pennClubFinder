// Matching score, adapted from reference/demo.html for real Penn Clubs data.
// Club size replaces hours per week, which Penn Clubs doesn't provide.

const VIBE_TAGS = {
  social: ['Social', 'Recreation', 'Club Sports', 'Outdoors', 'Food', 'Travel', 'Greek Life', 'Special Interest', 'Comedy'],
  career: ['Pre-professional', 'Business', 'Consulting', 'Entrepreneurship', 'Law', 'Medicine', 'Technology', 'Programming', 'Engineering', 'Advising'],
  creative: ['Arts', 'Performing Arts', 'Music', 'Dance', 'Design', 'Media', 'Writing', 'Publication', 'Journalism', 'Theatre', 'A Cappella'],
  service: ['Community Service', 'Charity', 'Youth', 'Mentorship', 'Civic engagement', 'Advocacy', 'Peer Education', 'Environmental'],
  culture: ['Cultural', 'Religious/Spiritual', 'LGBTQ+', 'First Generation Low Income (FGLI)', 'Global affairs'],
}
const VIBES = Object.keys(VIBE_TAGS)

const SIZE_BUCKET = { '1-20': 0, '21-50': 1, '51-100': 1, '101+': 2 }
const WANT_BUCKET = { small: 0, mid: 1, big: 2 }

function vibeHits(club) {
  const hits = {}
  for (const v of VIBES) hits[v] = club.tags.filter((t) => VIBE_TAGS[v].includes(t)).length
  return hits
}

// Returns a match score between 41 and 99.
export function scoreClub(club, answers) {
  const hits = vibeHits(club)
  const best = Math.max(...Object.values(hits))
  let score = 0

  // Vibe: the club's strongest vibe, any overlap, or none.
  if (best > 0 && hits[answers.vibe] === best) score += 50
  else if (hits[answers.vibe] > 0) score += 38
  else score += 12

  // Size: same bucket, one apart, two apart.
  const diff = Math.abs(SIZE_BUCKET[club.size] - WANT_BUCKET[answers.size])
  score += diff === 0 ? 30 : diff === 1 ? 16 : 4

  // Application.
  if (!club.applicationRequired || answers.apply === 'yes') score += 19

  return Math.max(41, Math.min(99, score))
}

// Returns clubs with a `score` field, best match first. Ties go to clubs
// currently accepting members, then to the more popular club.
export function rankClubs(clubs, answers) {
  return clubs
    .map((club) => ({ ...club, score: scoreClub(club, answers) }))
    .sort(
      (a, b) =>
        b.score - a.score ||
        Number(b.acceptingMembers) - Number(a.acceptingMembers) ||
        b.favoriteCount - a.favoriteCount,
    )
}
