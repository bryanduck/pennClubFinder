// Browse groups. Every club lands in exactly one group.
// 1. A few defining traits settle it outright (a faith tag, Greek Life,
//    club sports, a Wharton club, consulting, performing arts).
// 2. Otherwise the club goes to the group whose tags it overlaps most.
//    Identity and subject tags weigh more than generic ones like
//    "Academic" or "Social", and ties go to the group listed first.
const has = (club, list) => club.tags.some((t) => list.includes(t))

export const GROUPS = [
  { id: 'cultural', label: 'Cultural & Identity' },
  { id: 'performing', label: 'Performing Arts' },
  { id: 'wharton', label: 'Wharton & Business' },
  { id: 'consulting', label: 'Consulting' },
  { id: 'tech', label: 'Tech & Engineering' },
  { id: 'health', label: 'Health & Medicine' },
  { id: 'sports', label: 'Sports & Rec' },
  { id: 'law', label: 'Law, Policy & Advocacy' },
  { id: 'service', label: 'Service & Mentorship' },
  { id: 'academic', label: 'Science & Academic' },
  { id: 'arts', label: 'Arts, Media & Writing' },
  { id: 'faith', label: 'Faith' },
  { id: 'social', label: 'Social & Greek Life' },
]

const HARD_RULES = [
  ['faith', (c) => has(c, ['Religious/Spiritual'])],
  ['social', (c) => has(c, ['Greek Life'])],
  ['sports', (c) => has(c, ['Club Sports'])],
  ['wharton', (c) => c.isWharton || /wharton/i.test(c.name)],
  ['consulting', (c) => has(c, ['Consulting'])],
  ['performing', (c) => has(c, ['Performing Arts', 'Dance', 'A Cappella', 'Theatre', 'Comedy'])],
]

// Checked in this order; on a tie the earlier group wins.
export const GROUP_TAGS = [
  ['cultural', ['Cultural', 'LGBTQ+', 'First Generation Low Income (FGLI)']],
  ['tech', ['Technology', 'Programming', 'Engineering']],
  ['health', ['Medicine', 'Health']],
  ['wharton', ['Business', 'Entrepreneurship']],
  ['law', ['Law', 'Politics', 'Global affairs', 'Student Governance', 'Advocacy']],
  ['arts', ['Arts', 'Design', 'Media', 'Publication', 'Journalism', 'Writing']],
  ['performing', ['Music']],
  ['sports', ['Recreation', 'Outdoors']],
  ['service', ['Community Service', 'Charity', 'Youth', 'Mentorship', 'Peer Education', 'Civic engagement', 'Environmental']],
  ['academic', ['Science', 'Academic', 'Social Science', 'Instructional', 'Public speaking', 'Competitive']],
  ['social', ['Social', 'Food', 'Travel', 'Special Interest']],
]

// Tag weights; unlisted tags count 1.
const WEIGHTS = {
  Cultural: 2.5,
  'LGBTQ+': 2.5,
  'First Generation Low Income (FGLI)': 2.5,
  Technology: 1.5,
  Programming: 1.5,
  Engineering: 1.5,
  Medicine: 1.5,
  Law: 1.5,
  Politics: 1.5,
  'Community Service': 1.5,
  Charity: 1.5,
  Youth: 1.5,
  Advocacy: 0.75,
  Academic: 0.5,
  Social: 0.5,
  'Special Interest': 0.5,
  'Civic engagement': 0.5,
  Mentorship: 0.5,
  'Peer Education': 0.5,
}

export function assignGroup(club) {
  const hard = HARD_RULES.find(([, test]) => test(club))
  if (hard) return hard[0]

  let best = 'social'
  let bestScore = 0
  for (const [id, tags] of GROUP_TAGS) {
    const score = club.tags
      .filter((t) => tags.includes(t))
      .reduce((sum, t) => sum + (WEIGHTS[t] ?? 1), 0)
    if (score > bestScore) {
      best = id
      bestScore = score
    }
  }
  return best
}

export function getGroup(id) {
  return GROUPS.find((g) => g.id === id)
}
