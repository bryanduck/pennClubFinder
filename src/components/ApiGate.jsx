import './ApiGate.css'

// Shows a loading or error state until the API data a page needs is ready.
export default function ApiGate({ status, onRetry, children }) {
  if (status === 'ready') return children

  if (status === 'error') {
    return (
      <section className="panel api-gate" role="alert">
        <h1>Can't reach the ClubSwipe API</h1>
        <p>
          The Python backend isn't responding. Start it with <code>npm run dev:api</code>, then try
          again.
        </p>
        <button type="button" className="btn btn--primary" onClick={onRetry}>
          Try again
        </button>
      </section>
    )
  }

  return (
    <section className="panel api-gate" aria-busy="true">
      <div className="api-gate__spinner" aria-hidden="true" />
      <p>Loading clubs…</p>
    </section>
  )
}
