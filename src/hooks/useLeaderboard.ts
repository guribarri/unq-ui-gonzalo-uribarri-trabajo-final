import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'palabras-encadenadas:top10'
const MAX_ENTRIES = 10

export type LeaderboardEntry = {
  id: number
  score: number
  wordCount: number
  date: number
}

// Mayor puntaje primero; si empatan, queda arriba el más viejo.
const rank = (entries: LeaderboardEntry[]) =>
  [...entries]
    .sort((first, second) => second.score - first.score || first.date - second.date)
    .slice(0, MAX_ENTRIES)

// Se ordena también al cargar, por si lo guardado se editó a mano.
const loadEntries = (): LeaderboardEntry[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(saved) ? rank(saved) : []
  } catch {
    return []
  }
}

export const useLeaderboard = () => {
  const [entries, setEntries] = useState(loadEntries)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }, [entries])

  // Si la entrada ya está (mismo id), no se vuelve a agregar.
  const addEntry = useCallback((entry: LeaderboardEntry) => {
    setEntries((previousEntries) =>
      previousEntries.some(({ id }) => id === entry.id)
        ? previousEntries
        : rank([...previousEntries, entry]),
    )
  }, [])

  return { entries, addEntry }
}
