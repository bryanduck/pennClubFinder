// Real club data from Penn Clubs (see reference/pennclubs.md).
// The raw JSON is mapped into the shape the app uses.
import raw from '../../reference/pennclubs.json'
import { assignGroup } from './groups.js'

const PALETTE = ['#990000', '#011F5B', '#ff5c8a', '#0a7d4f', '#5b2bbf', '#2f6fd6', '#c98a00', '#d4572a', '#13424e', '#7a4a22']
const SMALL_WORDS = new Set(['of', 'the', 'at', 'for', 'and', 'in', 'a', 'an', 'to', 'on'])

function initialsFor(name) {
  const words = name
    .replace(/\(.*?\)/g, ' ')
    .split(/[\s|@&/-]+/)
    .filter((w) => /^[A-Za-z0-9]/.test(w) && !SMALL_WORDS.has(w.toLowerCase()))
  return words
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || '?'
}

function colorFor(id) {
  let h = 0
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return PALETTE[h % PALETTE.length]
}

export const CLUBS = raw.map((c) => {
  const club = {
    id: c.id,
    name: c.name,
    description: c.subtitle || '',
    tags: c.tags,
    membership: c.membership,
    applicationRequired: c.applicationRequired,
    recruitingCycle: c.recruitingCycle,
    size: c.size,
    sizeLabel: `${c.size.replace('-', '–')} members`,
    acceptingMembers: c.acceptingMembers,
    isWharton: c.isWharton,
    founded: c.founded,
    favoriteCount: c.favoriteCount,
    imageUrl: c.imageUrl,
    url: c.url,
    initials: initialsFor(c.name),
    color: colorFor(c.id),
  }
  club.group = assignGroup(club)
  return club
})

// Popularity percentile (0 = least bookmarked, 1 = most) on Penn Clubs.
const byFavorites = [...CLUBS].sort((a, b) => a.favoriteCount - b.favoriteCount)
byFavorites.forEach((c, i) => {
  c.popularity = i / (byFavorites.length - 1)
})

const BY_ID = new Map(CLUBS.map((c) => [c.id, c]))

export function getClub(id) {
  return BY_ID.get(id)
}
