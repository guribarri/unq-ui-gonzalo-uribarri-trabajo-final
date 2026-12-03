type ResultProps = {
  label: string
  value: number
}

function Result({ label, value }: ResultProps) {
  return (
    <div className="col">
      <div className="small text-body-secondary">{label}</div>
      <div className="display-6 fw-bold">{value}</div>
    </div>
  )
}

type GameOverProps = {
  score: number
  wordCount: number
  isTopScore: boolean
  onPlayAgain: () => void
}

function GameOver({ score, wordCount, isTopScore, onPlayAgain }: GameOverProps) {
  return (
    <div className="card border-danger text-center" role="status">
      <div className="card-body">
        <i className="bi bi-hourglass-bottom fs-1 text-danger" />
        <h2 className="h3 mt-2 mb-1">¡Se terminó el tiempo!</h2>
        <p className="text-body-secondary">Fin de la partida</p>
        <div className="row">
          <Result label="Palabras encadenadas" value={wordCount} />
          <Result label="Puntaje final" value={score} />
        </div>
        {isTopScore && (
          <div className="mt-3">
            <span className="badge text-bg-warning fs-6">
              <i className="bi bi-trophy-fill me-2" />
              ¡Entraste al top 10!
            </span>
          </div>
        )}
        <button
          type="button"
          className="btn btn-primary btn-lg mt-3"
          autoFocus
          onClick={onPlayAgain}
        >
          <i className="bi bi-arrow-repeat me-2" />
          Jugar de nuevo
        </button>
      </div>
    </div>
  )
}

export default GameOver
