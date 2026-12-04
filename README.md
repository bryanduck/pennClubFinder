# ClubSwipe

ClubSwipe is a Tinder-style club matcher for University of Pennsylvania students, built as a Penn Spark Blue pitch project. Students answer a three-question quiz about time, vibe and whether they're willing to apply, then swipe through club cards ranked by how well each club fits. Right-swipes become matches, which they can review, open and edit. Everything runs in the browser: there's no backend or login, and progress is saved in `localStorage`.

> **Note:** Penn Spark is the only real club. Every other club in the app is sample data for the demo.

## Run it locally

```bash
npm install
npm run dev      # start the dev server at http://localhost:5173
npm run build    # production build into dist/
npm run lint     # ESLint
```

Built with Vite, React and React Router. The original single-file prototype lives in `reference/demo.html`.
