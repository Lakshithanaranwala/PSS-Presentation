import { createContext, useContext } from 'react'

interface DeckContextValue {
  current: number
  direction: 1 | -1
  total: number
  isTransitioning: boolean
}

export const DeckContext = createContext<DeckContextValue>({
  current: 0,
  direction: 1,
  total: 9,
  isTransitioning: false,
})

export function useDeckContext() {
  return useContext(DeckContext)
}
