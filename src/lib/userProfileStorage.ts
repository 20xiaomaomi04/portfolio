/** 用户资料与自建项目链接（localStorage 持久化） */

export const USER_PROFILE_STORAGE_KEY = 'portfolio:user-profile'
export const USER_MANAGED_PROJECTS_STORAGE_KEY = 'portfolio:user-managed-projects'

export type UserProfile = {
  name: string
  email: string
  github: string
}

export type ManagedProject = {
  id: string
  name: string
  url: string
  /** 可选：展示用，由资料页合并保留 */
  description?: string
  image?: string
  tags?: string[]
}

const defaultProfile: UserProfile = {
  name: '',
  email: '',
  github: '',
}

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function loadUserProfile(): UserProfile {
  const data = safeParse<UserProfile>(localStorage.getItem(USER_PROFILE_STORAGE_KEY), defaultProfile)
  return {
    name: typeof data.name === 'string' ? data.name : '',
    email: typeof data.email === 'string' ? data.email : '',
    github: typeof data.github === 'string' ? data.github : '',
  }
}

export function saveUserProfile(profile: UserProfile): void {
  localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(profile))
}

export function loadManagedProjects(): ManagedProject[] {
  const list = safeParse<unknown>(localStorage.getItem(USER_MANAGED_PROJECTS_STORAGE_KEY), [])
  if (!Array.isArray(list)) return []
  return list
    .filter(
      (item): item is ManagedProject =>
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        'name' in item &&
        'url' in item &&
        typeof (item as ManagedProject).id === 'string' &&
        typeof (item as ManagedProject).name === 'string' &&
        typeof (item as ManagedProject).url === 'string',
    )
    .map((p) => ({
      id: p.id,
      name: p.name,
      url: p.url,
      ...(typeof p.description === 'string' ? { description: p.description } : {}),
      ...(typeof p.image === 'string' ? { image: p.image } : {}),
      ...(Array.isArray(p.tags) ? { tags: p.tags.filter((t): t is string => typeof t === 'string') } : {}),
    }))
}

export function saveManagedProjects(projects: ManagedProject[]): void {
  localStorage.setItem(USER_MANAGED_PROJECTS_STORAGE_KEY, JSON.stringify(projects))
}
