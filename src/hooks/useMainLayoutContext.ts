import { useOutletContext } from 'react-router-dom'
import type { MainLayoutContextValue } from '../types/layoutContext'

export function useMainLayoutContext(): MainLayoutContextValue {
  return useOutletContext<MainLayoutContextValue>()
}
