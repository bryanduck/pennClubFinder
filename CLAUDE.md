# ClubSwipe

ClubSwipe is a Tinder-style club matcher for University of Pennsylvania students. A student answers a 3-question quiz, swipes through club cards ranked by how well they fit, and ends with a list of matches. It is a Penn Spark Blue pitch project, so the goal is a polished, demo-ready frontend, not a production system.

A working single-file prototype lives at `reference/demo.html`; it is the source of truth for look and copy. Club data now comes from real Penn Clubs data in `reference/pennclubs.json` (field guide in `reference/pennclubs.md`). Do not edit or delete anything in `reference/`.

## Stack and commands

- Frontend: Vite + React (JavaScript, not TypeScript)
- Routing: `react-router` (v7, import from `"react-router"`)
- Styling: plain CSS files per component, no UI library, no Tailwind
- Backend: Python FastAPI in `backend/` (Python 3.9 compatible, so no `X | None` syntax). It owns the club data, grouping and match scoring; the frontend fetches `GET /api/clubs` and `POST /api/match` via `src/lib/api.js`. No database, no login; user state (answers, matches, seen) lives in `localStorage`
- First-time setup: `npm install` and `npm run setup:api` (creates `.venv`, installs `requirements.txt`)
- `npm run dev:api` starts the API on :8000 (docs at `/api/docs`), `npm run dev` starts Vite on :5173 and proxies `/api` to it, `npm run dev:all` runs both. `npm run build` and `npm run lint` must pass

## Rules for working in this repo

- Work through the phases below in order. Finish and verify one phase before starting the next.
- After each phase: run `npm run lint` and `npm run build`, fix every error, then commit with a message like `Phase 2: swipe deck`. Do not push; the user pushes.
- Keep components small and in `src/components/`. Keep pages in `src/pages/`.
- Do not add dependencies beyond `react-router` (frontend) and `fastapi`/`uvicorn` (backend) unless asked.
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
    ClubBadge.jsx
    GroupTabs.jsx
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

`backend/clubs.py` loads `reference/pennclubs.json` and maps each club to: `id`, `name`, `description` (Penn Clubs subtitle), `tags`, `membership`, `applicationRequired`, `recruitingCycle`, `size` ("1-20" | "21-50" | "51-100" | "101+"), `sizeLabel`, `acceptingMembers`, `isWharton`, `founded`, `favoriteCount`, `imageUrl` (may be null; fall back to `initials` on `color`), `url`, `group`, and `popularity` (favoriteCount percentile, 0–1).

`backend/groups.py` has `assign_group`, which puts every club in exactly one group (hard rules first, then weighted tag overlap). `src/data/groups.js` holds only the group ids and labels for the UI; the ids must match `GROUP_IDS` in Python.

Quiz answers (7 questions, `src/data/questions.js`): `{ school: "college" | "wharton" | "engineering" | "nursing", interests: [group ids, 1–3], vibe: "social" | "career" | "creative" | "service" | "culture", size: "small" | "mid" | "big", apply: "open" | "apply" | "any", timing: "now" | "spring" | "fall" | "any", popularity: "popular" | "hidden" | "either" }`. Saved answers missing any of these are ignored, so the quiz shows again.

## Matching logic

`backend/matching.py` awards points per answer (120 max) and scales the total to a 41–99% match:
- Interests (35): club is in a chosen group 35; its tags overlap a chosen group 18
- Vibe (25): chosen vibe is the club's strongest vibe 25; any tag matches 18; else 5
- Size (15): same bucket 15, one apart 8, two apart 2 (1-20 small, 21-100 mid, 101+ big)
- Selectiveness (15): club's membership type is allowed by the answer 15, else 0 (open = Open Membership only; apply = also Application Required; any = everything)
- Timing (10): "now" needs `acceptingMembers` or an Open cycle; spring/fall need that season, Both or Open; Unknown cycle 5
- School (10): Wharton boosts Wharton, business and consulting clubs; Engineering boosts tech; Nursing boosts health; The College gives everyone 7
- Popularity (10): scaled by the club's `favoriteCount` percentile (or its inverse for hidden gems); "either" gives 5

Sort by score, then clubs accepting members, then `favoriteCount`.

## Phases

### Phase 1: Foundation
- Install `react-router`. Set up routes `/`, `/swipe`, `/matches`, `/club/:id` in `App.jsx`
- Move club data into `src/data/clubs.js` and scoring into `src/lib/match.js`
- Add `src/lib/storage.js` with `loadAnswers`, `saveAnswers`, `loadMatches`, `saveMatches`, `resetAll`
- Global styles in `index.css`: minimal look, with a white background (`#ffffff`), Penn red `#990000` as the single accent, hairline borders instead of heavy shadows, DM Sans only, light mode only (no dark theme). Shared `.btn--primary` / `.btn--ghost` button styles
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
- Right swipe adds the club to matches and saves. No "It's a match" pop-up (removed on request)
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

Live sync with the Penn Clubs API, PennKey login, a database for saved matches across devices, club-side profiles, and analytics. Do not start any of these.
