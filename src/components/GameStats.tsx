type StatProps = {
  icon: string
  label: string
  value: number | string
  isWarning?: boolean
}

function Stat({ icon, label, value, isWarning = false }: StatProps) {
  return (
    <div className="col">
      <div className="card h-100 text-center">
        <div className="card-body py-2">
          <div className="small text-body-secondary">
            <i className={`bi ${icon} me-1`} />
            {label}
          </div>
          <div className={`fs-3 fw-bold ${isWarning ? 'text-danger' : ''}`}>{value}</div>
        </div>
      </div>
    </div>
  )
}

type GameStatsProps = {
  score: number
  wordCount: number
  timeLeft: number
}

const WARNING_SECONDS = 5

function GameStats({ score, wordCount, timeLeft }: GameStatsProps) {
  return (
    <div className="row g-3">
      <Stat icon="bi-star-fill" label="Puntaje" value={score} />
      <Stat icon="bi-link-45deg" label="Palabras" value={wordCount} />
      <Stat
        icon="bi-hourglass-split"
        label="Tiempo"
        value={`${timeLeft}s`}
        isWarning={timeLeft <= WARNING_SECONDS}
      />
    </div>
  )
}

export default GameStats
