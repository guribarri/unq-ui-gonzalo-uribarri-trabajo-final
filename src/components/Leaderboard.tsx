import type { LeaderboardEntry } from '../hooks/useLeaderboard'

type LeaderboardProps = {
  entries: LeaderboardEntry[]
  currentGameId: number
}

const formatDate = (timestamp: number) => new Date(timestamp).toLocaleDateString('es-AR')

function Leaderboard({ entries, currentGameId }: LeaderboardProps) {
  if (entries.length === 0) {
    return <p className="text-body-secondary mb-0">Todavía no hay puntajes guardados.</p>
  }

  return (
    <table className="table table-sm mb-0 text-center align-middle">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Puntaje</th>
          <th scope="col">Palabras</th>
          <th scope="col">Fecha</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry, index) => (
          <tr key={entry.id} className={entry.id === currentGameId ? 'table-primary' : ''}>
            <th scope="row">{index + 1}</th>
            <td className="fw-bold">{entry.score}</td>
            <td>{entry.wordCount}</td>
            <td>{formatDate(entry.date)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default Leaderboard
