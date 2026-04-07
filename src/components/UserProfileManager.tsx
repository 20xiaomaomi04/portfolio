import { useCallback, useEffect, useState } from 'react'
import type { ManagedProject, UserProfile } from '../lib/userProfileStorage'
import { PORTFOLIO_PROJECTS_UPDATED_EVENT } from '../hooks/useManagedProjectsFromStorage'
import {
  USER_MANAGED_PROJECTS_STORAGE_KEY,
  USER_PROFILE_STORAGE_KEY,
  loadManagedProjects,
  loadUserProfile,
  saveManagedProjects,
  saveUserProfile,
} from '../lib/userProfileStorage'

type UserProfileManagerProps = {
  /** 保存成功后通知父组件，用于同步联系方式展示等 */
  onProfileSaved?: (profile: UserProfile) => void
}

function newProjectId(): string {
  return crypto.randomUUID()
}

function UserProfileManager({ onProfileSaved }: UserProfileManagerProps) {
  const [profile, setProfile] = useState<UserProfile>(() => loadUserProfile())
  const [projects, setProjects] = useState<ManagedProject[]>(() => loadManagedProjects())
  const [savedHint, setSavedHint] = useState(false)

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === USER_PROFILE_STORAGE_KEY && e.newValue) {
        setProfile(loadUserProfile())
      }
      if (e.key === USER_MANAGED_PROJECTS_STORAGE_KEY && e.newValue !== null) {
        setProjects(loadManagedProjects())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const handleSave = useCallback(() => {
    const prev = loadManagedProjects()
    const merged = projects.map((p) => {
      const old = prev.find((o) => o.id === p.id)
      return old ? { ...old, name: p.name, url: p.url } : p
    })
    saveUserProfile(profile)
    saveManagedProjects(merged)
    onProfileSaved?.(profile)
    window.dispatchEvent(new CustomEvent(PORTFOLIO_PROJECTS_UPDATED_EVENT))
    setSavedHint(true)
    window.setTimeout(() => setSavedHint(false), 2000)
  }, [profile, projects, onProfileSaved])

  const addProject = () => {
    setProjects((prev) => [...prev, { id: newProjectId(), name: '', url: '' }])
  }

  const updateProject = (id: string, patch: Partial<Pick<ManagedProject, 'name' | 'url'>>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }

  const removeProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <section
      id="user-profile"
      className="mx-auto mt-16 w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-violet-200/40 bg-white/60 p-8 text-left shadow-xl shadow-violet-500/5 backdrop-blur-sm dark:border-violet-500/20 dark:bg-zinc-900/50 sm:p-10"
    >
      <div className="space-y-4">
        <p className="font-mono text-xs tracking-[0.2em] text-violet-500 dark:text-violet-400">PROFILE / CONFIG</p>
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
          资料与项目链接
        </h2>
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          编辑个人信息与自建项目列表，数据保存在本机浏览器（localStorage）。
        </p>
      </div>

      <div className="mt-10 space-y-10">
        <fieldset className="space-y-4">
          <legend className="text-sm font-medium text-zinc-900 dark:text-zinc-100">个人信息</legend>
          <div className="grid gap-5 sm:grid-cols-3">
            <label className="block space-y-1.5">
              <span className="text-xs text-zinc-400">姓名</span>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-xl border border-violet-200/60 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none ring-violet-400/30 focus:ring-2 dark:border-violet-500/30 dark:bg-zinc-950/80"
                placeholder="你的姓名"
                autoComplete="name"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs text-zinc-400">邮箱</span>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                className="w-full rounded-xl border border-violet-200/60 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none ring-violet-400/30 focus:ring-2 dark:border-violet-500/30 dark:bg-zinc-950/80"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs text-zinc-400">GitHub</span>
              <input
                type="url"
                value={profile.github}
                onChange={(e) => setProfile((p) => ({ ...p, github: e.target.value }))}
                className="w-full rounded-xl border border-violet-200/60 bg-white px-3 py-2.5 text-sm text-zinc-900 outline-none ring-violet-400/30 focus:ring-2 dark:border-violet-500/30 dark:bg-zinc-950/80"
                placeholder="https://github.com/username"
                autoComplete="url"
              />
            </label>
          </div>
        </fieldset>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">项目列表（名称 + 链接）</h3>
            <button
              type="button"
              onClick={addProject}
              className="rounded-full bg-violet-600 px-4 py-2 text-sm text-white ring-2 ring-transparent transition-all duration-150 hover:scale-[1.02] hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/30 hover:ring-violet-300/50 dark:bg-violet-500"
            >
              新增项目
            </button>
          </div>

          {projects.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-violet-200/60 bg-violet-50/40 px-4 py-8 text-center text-sm text-zinc-500 dark:border-violet-500/25 dark:bg-violet-950/20 dark:text-zinc-400">
              暂无项目，点击「新增项目」添加。
            </p>
          ) : (
            <ul className="space-y-4">
              {projects.map((p) => (
                <li
                  key={p.id}
                  className="flex flex-col gap-3 rounded-2xl border border-violet-100/80 bg-violet-50/30 p-4 dark:border-violet-500/15 dark:bg-zinc-900/50 sm:flex-row sm:items-end"
                >
                  <label className="block min-w-0 flex-1 space-y-1.5">
                    <span className="text-xs text-zinc-400">名称</span>
                    <input
                      type="text"
                      value={p.name}
                      onChange={(e) => updateProject(p.id, { name: e.target.value })}
                      className="w-full rounded-xl border border-violet-200/60 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-violet-400/30 focus:ring-2 dark:border-violet-500/30 dark:bg-zinc-950/80"
                      placeholder="项目名称"
                    />
                  </label>
                  <label className="block min-w-0 flex-[2] space-y-1.5">
                    <span className="text-xs text-zinc-400">URL</span>
                    <input
                      type="url"
                      value={p.url}
                      onChange={(e) => updateProject(p.id, { url: e.target.value })}
                      className="w-full rounded-xl border border-violet-200/60 bg-white px-3 py-2 text-sm text-zinc-900 outline-none ring-violet-400/30 focus:ring-2 dark:border-violet-500/30 dark:bg-zinc-950/80"
                      placeholder="https://"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => removeProject(p.id)}
                    className="shrink-0 rounded-full bg-red-50 px-4 py-2 text-xs text-red-700 ring-2 ring-transparent transition-all duration-150 hover:scale-[1.02] hover:bg-red-100/90 hover:ring-red-300/50 hover:shadow-md sm:mb-0.5"
                  >
                    删除
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-full bg-violet-600 px-6 py-2.5 text-sm font-medium text-white ring-2 ring-transparent transition-all duration-150 hover:scale-[1.02] hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/30 hover:ring-violet-300/50 dark:bg-violet-500"
          >
            保存到本地
          </button>
          {savedHint && (
            <span className="text-sm text-emerald-600" role="status">
              已保存
            </span>
          )}
        </div>
      </div>
    </section>
  )
}

export default UserProfileManager
