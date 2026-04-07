import { Link } from 'react-router-dom'
import { useManagedProjectsFromStorage } from '../hooks/useManagedProjectsFromStorage'
import { managedToProject } from '../lib/projectDisplay'

const cardSm =
  'flex flex-col rounded-2xl border bg-white/85 p-5 shadow-lg shadow-violet-500/5 transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.01] hover:shadow-xl dark:bg-zinc-900/70'

const btn =
  'mt-4 inline-flex w-fit items-center rounded-full bg-violet-600 px-4 py-2 text-sm font-medium text-white ring-2 ring-transparent transition-all duration-150 hover:scale-[1.02] hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/30 hover:ring-violet-300/50 dark:bg-violet-500'

function Projects() {
  const managed = useManagedProjectsFromStorage()
  const projects = managed.map(managedToProject)
  const featured = projects[0]
  const others = projects.slice(1)

  return (
    <section id="projects" className="mx-auto mt-16 w-full max-w-5xl animate-fade-in">
      <div className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-violet-500 dark:text-violet-400">PROJECTS</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
            项目展示
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">共 {projects.length} 个</p>
      </div>

      {projects.length === 0 ? (
        <div className="overflow-hidden rounded-2xl border-2 border-violet-200/60 bg-gradient-to-br from-violet-50 to-white p-8 shadow-xl shadow-violet-500/10 dark:border-violet-500/30 dark:from-violet-950/40 dark:to-zinc-900 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-widest text-violet-600 dark:text-violet-400">Featured</p>
          <h3 className="mt-3 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">还没有项目？从一条链接开始</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            优秀开发者作品集通常会突出 1 个主项目。在资料页添加后，将自动以 Featured 大卡片展示在首页与这里。
          </p>
          <Link
            to="/profile"
            className="mt-6 inline-flex rounded-full bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-150 hover:scale-[1.02] hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-500/30"
          >
            去资料页添加
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          {featured ? (
            <article className="relative overflow-hidden rounded-2xl border-2 border-violet-400/40 bg-gradient-to-br from-white via-violet-50/80 to-violet-100/40 p-8 shadow-2xl shadow-violet-500/15 transition-all duration-150 hover:-translate-y-1 hover:shadow-violet-500/25 dark:border-violet-500/40 dark:from-zinc-900 dark:via-violet-950/50 dark:to-zinc-950 sm:p-10">
              <div className="absolute right-6 top-6 font-mono text-[10px] uppercase tracking-widest text-violet-500 dark:text-violet-400">
                Featured
              </div>
              <h3 className="max-w-2xl pr-16 text-2xl font-semibold text-zinc-900 dark:text-zinc-50 sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {featured.description.trim() || '暂无描述'}
              </p>
              <a
                href={featured.link || '#'}
                target="_blank"
                rel="noreferrer"
                className={`${btn} mt-8 px-6 py-3 text-base`}
              >
                项目链接
              </a>
            </article>
          ) : null}

          {others.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2">
              {others.map((project, i) => {
                const desc = project.description.trim() || '暂无描述'
                return (
                  <article
                    key={project.id}
                    className={`${cardSm} border-violet-200/50 hover:border-violet-300/70 dark:border-violet-500/25 dark:hover:border-violet-400/40 ${i % 2 === 1 ? 'sm:border-l-violet-200/80 dark:sm:border-l-violet-500/30' : ''}`}
                  >
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{project.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-snug text-zinc-500 dark:text-zinc-400" title={desc}>
                      {desc}
                    </p>
                    <a href={project.link || '#'} target="_blank" rel="noreferrer" className={btn}>
                      项目链接
                    </a>
                  </article>
                )
              })}
            </div>
          ) : null}
        </div>
      )}
    </section>
  )
}

export default Projects
