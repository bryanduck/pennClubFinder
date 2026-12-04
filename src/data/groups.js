// Browse group labels. Which group each club belongs to is decided by the
// Python API (backend/groups.py); these ids must match its GROUP_IDS.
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

export function getGroup(id) {
  return GROUPS.find((g) => g.id === id)
}
