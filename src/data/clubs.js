// Club data copied from reference/demo.html.
// Penn Spark is the only real club; every other club is sample data.
export const CLUBS = [
  { id: 'penn-spark', name: 'Penn Spark', initials: 'PS', color: '#ff5c8a', description: 'Design and build creative apps with a team. The Blue bootcamp teaches beginners first.', hoursPerWeek: 6, hoursLabel: '5–7 hrs/wk', applicationRequired: true, tags: ['creative', 'career'], extras: ['Beginner friendly'], real: true },
  { id: 'locust-lappers', name: 'Locust Lappers', initials: 'LL', color: '#0a7d4f', description: 'Easy social runs around campus and the Schuylkill, no pace too slow.', hoursPerWeek: 2, hoursLabel: '2 hrs/wk', applicationRequired: false, tags: ['social'], extras: ['Outdoors'], real: false },
  { id: 'bean-there-coffee-society', name: 'Bean There Coffee Society', initials: 'BT', color: '#7a4a22', description: 'Tour a new Philly café every week and rate the oat milk.', hoursPerWeek: 2, hoursLabel: '1–2 hrs/wk', applicationRequired: false, tags: ['social', 'creative'], extras: ['Low key'], real: false },
  { id: 'quaker-consulting-group', name: 'Quaker Consulting Group', initials: 'QC', color: '#011F5B', description: 'Real client projects for local businesses, with case interview prep.', hoursPerWeek: 9, hoursLabel: '8–10 hrs/wk', applicationRequired: true, tags: ['career'], extras: ['Client work'], real: false },
  { id: 'west-philly-tutoring-corps', name: 'West Philly Tutoring Corps', initials: 'WT', color: '#2f6fd6', description: 'Tutor middle schoolers in math and reading two afternoons a week.', hoursPerWeek: 4, hoursLabel: '3–4 hrs/wk', applicationRequired: false, tags: ['service'], extras: ['Off campus'], real: false },
  { id: 'night-owl-improv', name: 'Night Owl Improv', initials: 'NO', color: '#5b2bbf', description: 'Late-night comedy shows in the Quad. Auditions each semester.', hoursPerWeek: 5, hoursLabel: '4–6 hrs/wk', applicationRequired: true, tags: ['creative', 'social'], extras: ['Performing'], real: false },
  { id: 'penn-pickleball', name: 'Penn Pickleball', initials: 'PB', color: '#c98a00', description: 'Drop-in games, paddles provided, terrible trash talk encouraged.', hoursPerWeek: 2, hoursLabel: '2–3 hrs/wk', applicationRequired: false, tags: ['social'], extras: ['Drop in'], real: false },
  { id: 'undergrad-investment-circle', name: 'Undergrad Investment Circle', initials: 'UI', color: '#13424e', description: 'Pitch stocks, run a mock portfolio, and hear from alumni.', hoursPerWeek: 7, hoursLabel: '6–8 hrs/wk', applicationRequired: true, tags: ['career'], extras: ['Finance'], real: false },
  { id: 'garden-plot-collective', name: 'Garden Plot Collective', initials: 'GP', color: '#3f8f2e', description: 'Grow vegetables for a neighborhood food pantry.', hoursPerWeek: 2, hoursLabel: '2 hrs/wk', applicationRequired: false, tags: ['service', 'social'], extras: ['Outdoors'], real: false },
  { id: 'film-bros-anonymous', name: 'Film Bros Anonymous', initials: 'FB', color: '#222222', description: 'Watch one movie a week, argue about it, make a short film in spring.', hoursPerWeek: 3, hoursLabel: '2–3 hrs/wk', applicationRequired: false, tags: ['creative'], extras: ['Low key'], real: false },
  { id: 'hackers-for-housing', name: 'Hackers for Housing', initials: 'HH', color: '#990000', description: 'Build software for Philly housing nonprofits.', hoursPerWeek: 5, hoursLabel: '4–5 hrs/wk', applicationRequired: true, tags: ['service', 'career'], extras: ['Coding'], real: false },
  { id: 'board-game-night', name: 'Board Game Night', initials: 'BG', color: '#d4572a', description: 'Catan, Codenames, and snacks every Friday in Houston Hall.', hoursPerWeek: 2, hoursLabel: '1–3 hrs/wk', applicationRequired: false, tags: ['social'], extras: ['Drop in'], real: false },
]

export function getClub(id) {
  return CLUBS.find((c) => c.id === id)
}
