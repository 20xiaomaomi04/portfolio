import { useMainLayoutContext } from '../hooks/useMainLayoutContext'

function AboutPage() {
  const { contactProfile } = useMainLayoutContext()
  const name = contactProfile.name.trim()
  const email = contactProfile.email.trim()
  const github = contactProfile.github.trim()
  const hasAny = Boolean(name || email || github)

  return (
    <section className="mx-auto max-w-5xl rounded-[1.75rem] border border-violet-200/40 bg-white/60 p-10 text-left shadow-xl shadow-violet-500/5 backdrop-blur-sm dark:border-violet-500/20 dark:bg-zinc-900/50 sm:p-12">
      <p className="font-mono text-xs tracking-[0.2em] text-violet-500 dark:text-violet-400">ABOUT</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
        关于我
      </h1>

      {!hasAny ? (
        <p className="mt-8 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-base">
          请先在「资料」页面填写信息
        </p>
      ) : (
        <dl className="mt-10 max-w-xl space-y-8 text-sm sm:text-base">
          {name ? (
            <div className="border-b border-violet-200/35 pb-6 dark:border-violet-500/20">
              <dt className="font-mono text-xs uppercase tracking-wider text-violet-500 dark:text-violet-400">姓名</dt>
              <dd className="mt-2 text-zinc-900 dark:text-zinc-100">{name}</dd>
            </div>
          ) : null}
          {email ? (
            <div className="border-b border-violet-200/35 pb-6 dark:border-violet-500/20">
              <dt className="font-mono text-xs uppercase tracking-wider text-violet-500 dark:text-violet-400">邮箱</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${email}`}
                  className="text-violet-700 underline-offset-2 hover:underline dark:text-violet-300"
                >
                  {email}
                </a>
              </dd>
            </div>
          ) : null}
          {github ? (
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-violet-500 dark:text-violet-400">GitHub</dt>
              <dd className="mt-2">
                <a
                  href={github.startsWith('http') ? github : `https://${github}`}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-violet-700 underline-offset-2 hover:underline dark:text-violet-300"
                >
                  {github}
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
      )}
    </section>
  )
}

export default AboutPage
