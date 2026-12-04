import './MatchToast.css'

export default function MatchToast({ show }) {
  return (
    <div className={`match-toast${show ? ' match-toast--show' : ''}`} role="status">
      {show ? "It's a match ♥" : ''}
    </div>
  )
}
