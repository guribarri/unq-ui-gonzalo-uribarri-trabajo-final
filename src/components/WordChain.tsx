import { Fragment } from 'react'

type WordChainProps = {
  words: string[]
}

function WordChain({ words }: WordChainProps) {
  if (words.length === 0) {
    return <p className="text-body-secondary mb-0">Todavía no hay palabras en la cadena.</p>
  }

  return (
    <div className="d-flex flex-wrap align-items-center gap-2">
      {words.map((word, index) => (
        <Fragment key={word}>
          {index > 0 && <i className="bi bi-arrow-right text-body-secondary" />}
          <span className="badge text-bg-primary fs-6">{word}</span>
        </Fragment>
      ))}
    </div>
  )
}

export default WordChain
