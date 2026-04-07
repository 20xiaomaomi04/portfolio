import type { ManagedProject } from './userProfileStorage'
import type { Project } from '../data/projects'

/** 将 localStorage 中的项目转为展示用结构 */
export function managedToProject(m: ManagedProject): Project {
  return {
    id: m.id,
    title: m.name,
    link: m.url,
    description: typeof m.description === 'string' ? m.description : '',
    image: typeof m.image === 'string' ? m.image : '',
    tags: Array.isArray(m.tags) ? m.tags.filter((t): t is string => typeof t === 'string') : [],
  }
}
