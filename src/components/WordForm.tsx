import { useState, type ChangeEvent, type SubmitEvent } from 'react'
import type { SubmitResult } from '../hooks/useGame'

type WordFormProps = {
  nextLetter?: string
  error: string | null
  isValidating: boolean
  disabled: boolean
  onSubmit: (word: string) => Promise<SubmitResult>
  onInputChange: () => void
}

function WordForm({
  nextLetter,
  error,
  isValidating,
  disabled,
  onSubmit,
  onInputChange,
}: WordFormProps) {
  const [input, setInput] = useState('')

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value)
    onInputChange()
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = await onSubmit(input)
    if (result !== 'rejected') setInput('')
  }

  const renderHint = () => {
    if (disabled) return 'Se terminó el tiempo'
    if (!nextLetter) return 'Escribí cualquier palabra para empezar la cadena'
    return (
      <>
        La próxima palabra tiene que empezar con{' '}
        <strong className="text-primary">{nextLetter.toUpperCase()}</strong>
      </>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="word-input" className="form-label">
        {renderHint()}
      </label>
      <div className="input-group">
        <input
          id="word-input"
          type="text"
          className="form-control form-control-lg"
          placeholder="Escribí una palabra"
          autoComplete="off"
          autoFocus
          value={input}
          readOnly={isValidating}
          disabled={disabled}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={disabled || isValidating || !input.trim()}
        >
          {isValidating ? (
            <span className="spinner-border spinner-border-sm" aria-hidden="true" />
          ) : (
            <i className="bi bi-send-fill" />
          )}
          <span className="ms-2">Enviar</span>
        </button>
      </div>
      {error && (
        <div className="alert alert-danger d-flex align-items-center gap-2 mt-3 mb-0" role="alert">
          <i className="bi bi-exclamation-triangle-fill" />
          {error}
        </div>
      )}
    </form>
  )
}

export default WordForm
