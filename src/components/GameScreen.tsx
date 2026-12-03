import { useGame } from '../hooks/useGame'
import GameOver from './GameOver'
import GameStats from './GameStats'
import WordChain from './WordChain'
import WordForm from './WordForm'

type GameScreenProps = {
  onPlayAgain: () => void
}

function GameScreen({ onPlayAgain }: GameScreenProps) {
  const {
    words,
    score,
    nextLetter,
    error,
    isValidating,
    timeLeft,
    isGameOver,
    submitWord,
    clearError,
  } = useGame()

  return (
    <main className="container py-4">
      <div className="col-lg-8 mx-auto d-flex flex-column gap-4">
        <h1 className="text-center">
          <i className="bi bi-link-45deg me-2" />
          Palabras Encadenadas
        </h1>

        <GameStats score={score} wordCount={words.length} timeLeft={timeLeft} />

        {isGameOver ? (
          <GameOver score={score} wordCount={words.length} onPlayAgain={onPlayAgain} />
        ) : (
          <div className="card">
            <div className="card-body">
              <WordForm
                nextLetter={nextLetter}
                error={error}
                isValidating={isValidating}
                onSubmit={submitWord}
                onInputChange={clearError}
              />
            </div>
          </div>
        )}

        <div className="card">
          <div className="card-header">Cadena</div>
          <div className="card-body">
            <WordChain words={words} />
          </div>
        </div>
      </div>
    </main>
  )
}

export default GameScreen
