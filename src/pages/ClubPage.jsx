import { useParams } from 'react-router'

export default function ClubPage() {
  const { id } = useParams()
  return (
    <section className="panel">
      <h1>Club: {id}</h1>
    </section>
  )
}
