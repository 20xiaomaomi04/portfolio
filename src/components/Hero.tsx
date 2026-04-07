import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { CSSProperties, MouseEventHandler } from 'react'
import { useManagedProjectsFromStorage } from '../hooks/useManagedProjectsFromStorage'
import { managedToProject } from '../lib/projectDisplay'

type GlowPosition = {
  x: number
  y: number
}

/** 主按钮：紫 → 深紫渐变 + 轻发光（rounded-xl） */
const btnPrimary =
  'inline-flex w-fit items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-violet-600 to-violet-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/25 transition-all duration-200 hover:scale-[1.02] hover:from-violet-500 hover:to-violet-800 hover:shadow-lg hover:shadow-violet-400/40 dark:from-violet-500 dark:via-violet-600 dark:to-violet-900 dark:hover:shadow-violet-500/30'

function Hero() {
  const [glowPosition, setGlowPosition] = useState<GlowPosition>({ x: 50, y: 40 })
  const managed = useManagedProjectsFromStorage()
  const projects = managed.map(managedToProject)
  const projectCount = projects.length
  const featuredProjects = projects.slice(0, 3)
  const first = featuredProjects[0]
  const rest = featuredProjects.slice(1)

  const glowStyle = useMemo(
    () =>
      ({
        '--ink-x': `${glowPosition.x}%`,
        '--ink-y': `${glowPosition.y}%`,
      }) as CSSProperties,
    [glowPosition.x, glowPosition.y],
  )

  const handleMove: MouseEventHandler<HTMLElement> = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    const y = ((event.clientY - rect.top) / rect.height) * 100
    setGlowPosition({ x, y })
  }

  /** 右侧次级卡片：偏实体面板（最前层），与玻璃主壳分层 */
  const cardSecondary =
    'flex flex-col rounded-2xl border border-white/55 bg-gradient-to-br from-white to-violet-50/45 p-4 shadow-[0_8px_30px_-8px_rgba(79,70,229,0.12),0_1px_0_0_rgba(255,255,255,0.85)_inset] backdrop-blur-[2px] transition-all duration-200 hover:z-[1] hover:-translate-y-0.5 hover:scale-[1.02] hover:border-violet-200/70 hover:shadow-[0_16px_40px_-10px_rgba(79,70,229,0.2)] dark:border-white/12 dark:from-zinc-900 dark:to-violet-950/35 dark:shadow-[0_8px_32px_-10px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.06)] dark:hover:border-violet-500/40'

  return (
    <section
      id="hero"
      onMouseMove={handleMove}
      style={glowStyle}
      className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/35 bg-white/48 text-left shadow-[0_1px_0_0_rgba(255,255,255,0.65)_inset,0_28px_56px_-16px_rgba(79,70,229,0.16),0_12px_28px_-14px_rgba(15,23,42,0.1)] backdrop-blur-2xl dark:border-white/[0.12] dark:bg-zinc-950/42 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_32px_64px_-18px_rgba(0,0,0,0.55),0_12px_32px_-12px_rgba(91,33,182,0.15)] sm:rounded-2xl"
    >
      {/* 中层：仅氛围染色，压低透明度避免与前景文字竞争 */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] bg-[radial-gradient(ellipse_90%_60%_at_10%_0%,rgba(139,92,246,0.09),transparent_55%)] dark:bg-[radial-gradient(ellipse_90%_55%_at_8%_0%,rgba(139,92,246,0.12),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] bg-[radial-gradient(ellipse_70%_50%_at_100%_100%,rgba(56,189,248,0.07),transparent_50%)] opacity-90 dark:opacity-70"
        aria-hidden
      />

      {/* 中层动态光晕（仍在内容之下） */}
      <div
        className="pointer-events-none absolute -left-16 -top-20 z-[2] h-72 w-72 rounded-full bg-gradient-to-br from-violet-400/22 via-violet-200/10 to-transparent blur-3xl transition-transform duration-200 dark:from-violet-600/18 dark:via-violet-800/8"
        style={{
          transform: 'translate(calc(var(--ink-x) * 0.1), calc(var(--ink-y) * 0.08))',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-[2] h-64 w-64 rounded-full bg-gradient-to-tr from-sky-300/18 via-violet-400/10 to-transparent blur-3xl transition-transform duration-200 dark:from-sky-600/12 dark:via-violet-800/8"
        style={{
          transform: 'translate(calc(var(--ink-x) * -0.09), calc(var(--ink-y) * -0.08))',
        }}
      />

      {/* 最前层：清晰高对比文案与控件 */}
      <div className="relative z-[3] mx-auto flex max-w-5xl flex-col gap-14 px-6 py-14 md:flex-row md:items-start md:justify-between md:gap-16 md:px-12 md:py-[4.25rem]">
        {/* 左侧 */}
        <div className="flex max-w-2xl flex-col items-start gap-6 text-zinc-950 dark:text-zinc-50">
          <div className="flex w-full flex-col gap-5">
            <p className="max-w-xl text-base font-medium leading-snug tracking-tight text-transparent sm:text-[1.0625rem] bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-600 bg-clip-text dark:from-violet-400 dark:via-fuchsia-400 dark:to-indigo-400">
              Quiet craft for interfaces that feel obvious, not loud.
            </p>

            <h1 className="text-balance text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              <span className="text-zinc-950 dark:text-zinc-50">用作品记录</span>{' '}
              <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-violet-500 bg-clip-text text-transparent dark:from-violet-400 dark:via-fuchsia-400 dark:to-violet-400">
                成长
              </span>
              <br />
              <span className="text-zinc-950 dark:text-zinc-50">以简洁呈现</span>{' '}
              <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-indigo-400">
                价值
              </span>
            </h1>
          </div>

          <p className="max-w-lg text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-[1.05rem]">
            我专注于构建简洁、现代、可维护的前端体验。这里展示我的项目实践、技术栈与持续积累，希望让你在几分钟内了解我的能力与风格。
          </p>

          <div className="w-full border-t border-white/35 pt-8 dark:border-white/12">
            <p className="text-left text-sm text-zinc-600 dark:text-zinc-300">
              已完成项目：
              <span className="font-semibold text-violet-700 dark:text-violet-300">{projectCount}</span> 个
            </p>
            {featuredProjects.length === 0 ? (
              <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
                在「资料」页添加后，将在此处预览链接。
              </p>
            ) : (
              <ul className="mt-4 space-y-2.5" aria-label="项目预览">
                {featuredProjects.map((p) => (
                  <li
                    key={p.id}
                    className="rounded-xl border border-white/50 bg-white/75 px-3 py-3 text-sm shadow-[0_4px_14px_-4px_rgba(79,70,229,0.12)] backdrop-blur-sm transition-all duration-200 hover:border-violet-200/70 hover:bg-white/90 dark:border-white/12 dark:bg-zinc-900/75 dark:shadow-[0_4px_20px_-6px_rgba(0,0,0,0.45)] dark:hover:border-violet-500/35 dark:hover:bg-zinc-900/90"
                  >
                    <div className="font-semibold text-zinc-950 dark:text-zinc-50">{p.title}</div>
                    <a
                      href={p.link || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 block truncate text-xs text-violet-600/85 underline-offset-2 hover:text-violet-700 hover:underline dark:text-violet-400/90"
                    >
                      {p.link || '—'}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* 右侧 */}
        <div
          className="relative z-[3] mx-auto w-full max-w-sm shrink-0 md:mx-0 md:max-w-[min(100%,22rem)]"
          aria-label="项目展示"
        >
          <div className="mb-5 flex items-center gap-2">
            <span className="font-mono text-[10px] font-medium tracking-wider text-violet-600 dark:text-violet-400">
              SYS · PROJECTS
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-violet-300/50 to-transparent dark:from-violet-500/40" />
          </div>

          <div className="flex flex-col gap-4">
            {first ? (
              <>
                <article
                  className={`relative flex flex-col overflow-hidden rounded-2xl border border-white/55 bg-gradient-to-br from-white via-white to-violet-50/50 p-6 shadow-[0_12px_40px_-12px_rgba(79,70,229,0.18),0_1px_0_0_rgba(255,255,255,0.9)_inset] backdrop-blur-[2px] transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_22px_48px_-14px_rgba(79,70,229,0.22)] dark:border-white/12 dark:from-zinc-900 dark:via-zinc-900 dark:to-violet-950/55 dark:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.07)] ${rest.length ? 'ring-1 ring-violet-200/35 dark:ring-violet-500/25' : ''}`}
                >
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
                    Featured
                  </p>
                  <h3 className="mt-3 text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {first.title}
                  </h3>
                  <p
                    className="mt-2 truncate text-sm font-normal text-gray-500 dark:text-gray-400"
                    title={first.description}
                  >
                    {first.description.trim() || '暂无描述'}
                  </p>
                  <a href={first.link || '#'} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-6`}>
                    项目链接
                  </a>
                </article>
                {rest.map((p) => {
                  const desc = p.description.trim() || '暂无描述'
                  return (
                    <article key={p.id} className={cardSecondary}>
                      <h3 className="text-sm font-bold text-zinc-950 dark:text-zinc-50">{p.title}</h3>
                      <p
                        className="mt-1.5 truncate text-xs font-normal text-gray-500 dark:text-gray-400"
                        title={desc}
                      >
                        {desc}
                      </p>
                      <a href={p.link || '#'} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-4 px-3 py-2 text-xs`}>
                        打开
                      </a>
                    </article>
                  )
                })}
              </>
            ) : (
              <article className="flex flex-col overflow-hidden rounded-2xl border border-white/55 bg-gradient-to-br from-white via-white to-violet-50/45 p-6 shadow-[0_12px_40px_-12px_rgba(79,70,229,0.16),0_1px_0_0_rgba(255,255,255,0.9)_inset] backdrop-blur-[2px] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_22px_48px_-14px_rgba(79,70,229,0.2)] dark:border-white/12 dark:from-zinc-900 dark:via-zinc-900 dark:to-violet-950/50 dark:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.07)]">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
                  Featured
                </p>
                <h3 className="mt-3 text-lg font-bold text-zinc-950 dark:text-zinc-50">等待你的第一个项目</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  在资料页添加名称与链接，这里会以卡片形式展示，并作为作品集记忆点。
                </p>
                <Link to="/profile" className={`${btnPrimary} mt-6`}>
                  前往资料
                </Link>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
