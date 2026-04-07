import { useCallback, useEffect, useState } from 'react'
import {
  USER_MANAGED_PROJECTS_STORAGE_KEY,
  loadManagedProjects,
} from '../lib/userProfileStorage'
import type { ManagedProject } from '../lib/userProfileStorage'

/** 与 UserProfileManager 保存后派发的事件名一致，用于同标签页内刷新列表 */
export const PORTFOLIO_PROJECTS_UPDATED_EVENT = 'portfolio-projects-updated'

export function useManagedProjectsFromStorage(): ManagedProject[] {
  const [list, setList] = useState<ManagedProject[]>(() => loadManagedProjects())

  const refresh = useCallback(() => {
    setList(loadManagedProjects())
  }, [])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === USER_MANAGED_PROJECTS_STORAGE_KEY || e.key === null) {
        refresh()
      }
    }
    const onCustom = () => refresh()
    window.addEventListener('storage', onStorage)
    window.addEventListener(PORTFOLIO_PROJECTS_UPDATED_EVENT, onCustom)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(PORTFOLIO_PROJECTS_UPDATED_EVENT, onCustom)
    }
  }, [refresh])

  return list
}
