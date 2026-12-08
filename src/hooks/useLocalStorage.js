import { useEffect, useState } from 'react'

// Guarda una lista de elementos con campo `date` en localStorage
// y la recupera convirtiendo `date` de nuevo en un objeto Date.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved === null) return initialValue
      return JSON.parse(saved).map(item => ({ ...item, date: new Date(item.date) }))
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Sin espacio o almacenamiento bloqueado: la app sigue funcionando en memoria.
    }
  }, [key, value])

  return [value, setValue]
}
