# ClubSwipe

ClubSwipe is a Tinder-style club matcher for University of Pennsylvania students. A student answers a 3-question quiz, swipes through club cards ranked by how well they fit, and ends with a list of matches. It is a Penn Spark Blue pitch project, so the goal is a polished, demo-ready frontend, not a production system.

A working single-file prototype lives at `reference/demo.html`; it is the source of truth for look and copy. Club data now comes from real Penn Clubs data in `reference/pennclubs.json` (field guide in `reference/pennclubs.md`). Do not edit or delete anything in `reference/`.

## Stack and commands

- Vite + React (JavaScript, not TypeScript), already scaffolded in this folder
- Routing: `react-router` (v7, import from `"react-router"`)
- Styling: plain CSS files per component, no UI library, no Tailwind
- No backend, no database, no login. All data is hard-coded; user state lives in `localStorage`
- `npm run dev` starts the dev server, `npm run build` must pass, `npm run lint` must pass

## Rules for working in this repo

- Work through the phases below in order. Finish and verify one phase before starting the next.
- After each phase: run `npm run lint` and `npm run build`, fix every error, then commit with a message like `Phase 2: swipe deck`. Do not push; the user pushes.
- Keep components small and in `src/components/`. Keep pages in `src/pages/`.
- Do not add dependencies beyond `react-router` unless a phase says so.
- Wrap every `localStorage` read and write in try/catch; the app must work if storage is unavailable.
- All clubs are real Penn Clubs data. Show a small "Data from Penn Clubs" credit on the swipe, browse and club pages, and link each club page to its Penn Clubs `url`.

## Target file structure

```
src/
  data/clubs.js          club list (copy from reference/demo.html)
  lib/match.js           scoring function (copy logic from reference)
  lib/storage.js         load/save quiz answers and matches
  components/
    NavBar.jsx
    QuizStep.jsx
    ClubCard.jsx
    SwipeDeck.jsx
    MatchToast.jsx
  pages/
    QuizPage.jsx         route /
    SwipePage.jsx        route /swipe
    MatchesPage.jsx      route /matches
    ClubPage.jsx         route /club/:id
  App.jsx                router + layout
  main.jsx
  index.css              global tokens and fonts
```

## Data model

`src/data/clubs.js` imports `reference/pennclubs.json` and maps each club to: `id`, `name`, `description` (Penn Clubs subtitle), `tags`, `membership`, `applicationRequired`, `recruitingCycle`, `size` ("1-20" | "21-50" | "51-100" | "101+"), `sizeLabel`, `acceptingMembers`, `isWharton`, `founded`, `favoriteCount`, `imageUrl` (may be null; fall back to `initials` on `color`), `url`, and `group`.

`src/data/groups.js` defines the browse groups and `assignGroup`, which puts every club in exactly one group (hard rules first, then weighted tag overlap).

Quiz answers: `{ size: "small" | "mid" | "big", vibe: "social" | "career" | "creative" | "service" | "culture", apply: "yes" | "no" }`. Penn Clubs has no hours data, so size replaced the demo's hours question.

## Matching logic

Score out of 99, floor of 41 (`src/lib/match.js`):
- Vibe: Penn Clubs tags map to vibes via a lookup table. +50 if the chosen vibe is the club's strongest vibe, +38 if any tag matches it, otherwise +12
- Size: bucket club size (1-20 small, 21-100 mid, 101+ big). Same bucket +30, one apart +16, two apart +4
- Application: +19 if the club is open, or if the student is willing to apply; otherwise +0

Sort by score, then clubs accepting members, then `favoriteCount`.

## Phases

### Phase 1: Foundation
- Install `react-router`. Set up routes `/`, `/swipe`, `/matches`, `/club/:id` in `App.jsx`
- Move club data into `src/data/clubs.js` and scoring into `src/lib/match.js`
- Add `src/lib/storage.js` with `loadAnswers`, `saveAnswers`, `loadMatches`, `saveMatches`, `resetAll`
- Global styles in `index.css`: minimal look, with a neutral background (`#fafaf9` light, `#0b0b0c` dark), Penn red `#990000` as the single accent, hairline borders instead of heavy shadows, DM Sans only, and light and dark mode via `prefers-color-scheme`. Shared `.btn--primary` / `.btn--ghost` button styles
- Remove the Vite starter content and assets that are no longer used

Done when: every route renders a placeholder heading, and lint and build pass.

### Phase 2: Quiz
- `QuizPage` shows one question at a time using `QuizStep`, with a progress bar of 3 segments
- Questions, options and subtitles match the reference exactly
- On the last answer, save answers and navigate to `/swipe`
- If answers already exist in storage, show a "Continue swiping" button above the quiz

Done when: answering all three questions lands on `/swipe` and a refresh keeps the answers.

### Phase 3: Swipe deck
- `SwipePage` redirects to `/` if there are no saved answers
- `SwipeDeck` shows the top card plus the next card scaled behind it
- `ClubCard` shows initials on a colored header, match percentage, name, description, hours, an "Application required" or "Open to all" badge, and tag chips
- Swipe with pointer drag (threshold 100px, card rotates with drag, JOIN/PASS stamps fade in), with ✕ and ♥ buttons, and with left/right arrow keys
- Right swipe adds the club to matches, saves, and shows `MatchToast` ("It's a match!") for about 650ms
- Show "N clubs left · M matched" under the buttons
- When the deck is empty, navigate to `/matches`
- Respect `prefers-reduced-motion`

Done when: the full deck can be swiped by mouse, touch and keyboard, and matches survive a refresh.

### Phase 4: Matches and club pages
- `MatchesPage` lists matches sorted by score with initials badge, name, hours, application status and percentage. Each row links to `/club/:id`
- Empty state: "No matches yet" with a button back to `/swipe`
- `ClubPage` shows the full club card plus a "Remove from matches" or "Save" toggle, and a back link. Unknown ids show a friendly not-found message
- "Swipe again" button resets the deck (keeps quiz answers)

Done when: a user can open any matched club, unsave it, and see the list update.

### Phase 5: NavBar and polish
- `NavBar` on every page: ClubSwipe logo (links to `/`), links to Swipe and Matches, a badge with the match count, and a "Start over" button that calls `resetAll` and goes to `/`
- Check every page at 375px and 1280px wide; nothing should overflow horizontally
- Visible focus styles on all buttons and links; buttons at least 44px tall
- Page `<title>` is "ClubSwipe"

Done when: the app looks finished on a phone and a laptop, and lint and build pass with no warnings.

### Phase 6 (only if time remains): Deploy prep
- Add a `vercel.json` rewrite so client-side routes work on refresh:
  `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- Update `README.md` with a one-paragraph description, how to run it locally, and a note that clubs other than Penn Spark are sample data

## Out of scope for now (spring roadmap)

Live sync with the Penn Clubs API, PennKey login, a backend for saved matches across devices, club-side profiles, and analytics. Do not start any of these.
