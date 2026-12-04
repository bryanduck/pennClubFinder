# ClubSwipe

ClubSwipe is a Tinder-style club matcher for University of Pennsylvania students, built as a Penn Spark Blue pitch project. Students answer a 7-question quiz (school, interests, what they want out of a club, size, how selective, timing, big names vs hidden gems), then swipe through all 531 Penn clubs ranked by fit. They can browse clubs by group, search, and keep a list of matches.

Club data is a snapshot of the public [Penn Clubs](https://pennclubs.com) API and may be out of date.

## Stack

- **Frontend:** React 19 + React Router 7, built with Vite. Plain CSS.
- **Backend:** Python + FastAPI. Serves the club data and ranks clubs for a set of quiz answers.
- **Storage:** quiz answers and matches are saved in the browser (`localStorage`). No database or login yet.

## Run it locally

Needs Node 20+ and Python 3.9+.

```bash
npm install
npm run setup:api   # create .venv and install the Python dependencies
npm run dev:all     # API on :8000 + app on http://localhost:5173
```

Or run them in two terminals with `npm run dev:api` and `npm run dev`. API docs live at http://localhost:5173/api/docs.

## API

| Endpoint | What it does |
|---|---|
| `GET /api/clubs` | Every club, with its browse group and display fields |
| `GET /api/clubs/{id}` | One club |
| `POST /api/match` | Body: quiz answers. Returns every club id with a 41–99 match score, best first |
| `GET /api/health` | Health check |

## Other commands

```bash
npm run build    # production build of the frontend into dist/
npm run lint     # ESLint
```

`vercel.json` deploys the frontend as a static site and `api/index.py` as a Python function. The original single-file prototype lives in `reference/demo.html`.
