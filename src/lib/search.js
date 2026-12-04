// Case-insensitive search over a club's name, description and tags.
export function matchesQuery(club, query) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    club.name.toLowerCase().includes(q) ||
    club.description.toLowerCase().includes(q) ||
    club.tags.some((t) => t.toLowerCase().includes(q))
  )
}
