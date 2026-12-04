// Matching score for real Penn Clubs data. Each quiz answer earns points,
// and the total is scaled to a 41–99% match.
import { GROUP_TAGS } from '../data/groups.js'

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

const ALLOWED_MEMBERSHIP = {
  open: ['Open Membership'],
  apply: ['Open Membership', 'Application Required'],
}

const SCHOOL_FIT = {
  wharton: (c) => c.isWharton || c.group === 'wharton' || c.group === 'consulting',
  engineering: (c) => c.group === 'tech',
  nursing: (c) => c.group === 'health',
}

const GROUP_TAG_MAP = Object.fromEntries(GROUP_TAGS)

// Points per question; MAX is the best possible total.
const POINTS = { interests: 35, vibe: 25, size: 15, apply: 15, timing: 10, school: 10, popularity: 10 }
const MAX = Object.values(POINTS).reduce((a, b) => a + b, 0)

function interestPoints(club, interests) {
  if (interests.includes(club.group)) return POINTS.interests
  // Partial credit when the club's tags overlap a chosen group.
  const overlaps = interests.some((g) => club.tags.some((t) => GROUP_TAG_MAP[g]?.includes(t)))
  return overlaps ? 18 : 0
}

function vibePoints(club, vibe) {
  const hits = {}
  for (const v of VIBES) hits[v] = club.tags.filter((t) => VIBE_TAGS[v].includes(t)).length
  const best = Math.max(...Object.values(hits))
  if (best > 0 && hits[vibe] === best) return POINTS.vibe
  if (hits[vibe] > 0) return 18
  return 5
}

function sizePoints(club, size) {
  const diff = Math.abs(SIZE_BUCKET[club.size] - WANT_BUCKET[size])
  return [POINTS.size, 8, 2][diff]
}

function applyPoints(club, apply) {
  const allowed = ALLOWED_MEMBERSHIP[apply]
  return !allowed || allowed.includes(club.membership) ? POINTS.apply : 0
}

function timingPoints(club, timing) {
  const cycle = club.recruitingCycle
  if (timing === 'any') return POINTS.timing
  if (timing === 'now') return club.acceptingMembers || cycle === 'Open' ? POINTS.timing : 3
  if (cycle === 'Unknown') return 5
  const season = timing === 'spring' ? 'Spring' : 'Fall'
  return [season, 'Both', 'Open'].includes(cycle) ? POINTS.timing : 2
}

function schoolPoints(club, school) {
  const fits = SCHOOL_FIT[school]
  if (!fits) return 7 // The College: no school-specific boost.
  return fits(club) ? POINTS.school : 4
}

function popularityPoints(club, popularity) {
  if (popularity === 'popular') return Math.round(POINTS.popularity * club.popularity)
  if (popularity === 'hidden') return Math.round(POINTS.popularity * (1 - club.popularity))
  return 5
}

// Returns a match score between 41 and 99.
export function scoreClub(club, answers) {
  const raw =
    interestPoints(club, answers.interests) +
    vibePoints(club, answers.vibe) +
    sizePoints(club, answers.size) +
    applyPoints(club, answers.apply) +
    timingPoints(club, answers.timing) +
    schoolPoints(club, answers.school) +
    popularityPoints(club, answers.popularity)
  return Math.round(41 + (58 * raw) / MAX)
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
