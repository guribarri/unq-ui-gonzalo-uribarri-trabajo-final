type StatProps = {
  icon: string
  label: string
  value: number
}

function Stat({ icon, label, value }: StatProps) {
  return (
    <div className="col">
      <div className="card h-100 text-center">
        <div className="card-body py-2">
          <div className="small text-body-secondary">
            <i className={`bi ${icon} me-1`} />
            {label}
          </div>
          <div className="fs-3 fw-bold">{value}</div>
        </div>
      </div>
    </div>
  )
}

type GameStatsProps = {
  score: number
  wordCount: number
}

function GameStats({ score, wordCount }: GameStatsProps) {
  return (
    <div className="row g-3">
      <Stat icon="bi-star-fill" label="Puntaje" value={score} />
      <Stat icon="bi-link-45deg" label="Palabras" value={wordCount} />
    </div>
  )
}

export default GameStats
