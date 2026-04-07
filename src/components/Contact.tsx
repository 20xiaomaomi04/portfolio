type ContactProps = {
  email?: string
  githubUrl?: string
  githubLabel?: string
}

const DEFAULT_EMAIL = 'hello@example.com'
const DEFAULT_GITHUB_URL = 'https://github.com/'
const DEFAULT_GITHUB_LABEL = 'github.com/your-name'
const DEFAULT_SOCIAL_URL = 'https://x.com/'
const DEFAULT_SOCIAL_LABEL = '@your_handle'

function githubLabelFromUrl(url: string): string {
  try {
    const u = new URL(url)
    const path = u.pathname.replace(/\/$/, '')
    return path && path !== '/' ? `${u.host}${path}` : u.host
  } catch {
    return url
  }
}

const cardClass =
  'group rounded-2xl border border-violet-200/45 bg-white/90 p-5 shadow-lg shadow-violet-500/5 transition-all duration-150 hover:-translate-y-0.5 hover:scale-[1.01] hover:border-violet-300/70 hover:shadow-xl hover:shadow-violet-500/10 dark:border-violet-500/20 dark:bg-zinc-900/70 dark:hover:border-violet-400/50'

function Contact({ email, githubUrl, githubLabel }: ContactProps = {}) {
  const resolvedEmail = email?.trim() || DEFAULT_EMAIL
  const resolvedGithubUrl = githubUrl?.trim() || DEFAULT_GITHUB_URL
  const resolvedGithubLabel =
    githubLabel?.trim() ||
    (githubUrl?.trim() ? githubLabelFromUrl(githubUrl.trim()) : DEFAULT_GITHUB_LABEL)

  return (
    <section
      id="contact"
      className="mx-auto mt-16 w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-violet-200/40 bg-white/60 p-8 shadow-xl shadow-violet-500/5 backdrop-blur-sm dark:border-violet-500/20 dark:bg-zinc-900/50 sm:p-10"
    >
      <div className="space-y-4 text-left">
        <p className="font-mono text-xs tracking-[0.2em] text-violet-500 dark:text-violet-400">CONTACT</p>
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
          联系方式
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-base">
          如果你对我的项目感兴趣，欢迎通过以下方式联系我。我会尽快回复，进一步沟通合作方向或技术细节。
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        <a href={`mailto:${resolvedEmail}`} className={cardClass}>
          <p className="font-mono text-xs tracking-[0.2em] text-violet-500 dark:text-violet-400">邮箱</p>
          <p className="mt-3 text-sm font-medium text-zinc-900 transition-colors group-hover:text-violet-700 dark:text-zinc-100 dark:group-hover:text-violet-300">
            {resolvedEmail}
          </p>
        </a>

        <a href={resolvedGithubUrl} target="_blank" rel="noreferrer" className={cardClass}>
          <p className="font-mono text-xs tracking-[0.2em] text-violet-500 dark:text-violet-400">GitHub</p>
          <p className="mt-3 text-sm font-medium text-zinc-900 transition-colors group-hover:text-violet-700 dark:text-zinc-100 dark:group-hover:text-violet-300">
            {resolvedGithubLabel}
          </p>
        </a>

        <a href={DEFAULT_SOCIAL_URL} target="_blank" rel="noreferrer" className={cardClass}>
          <p className="font-mono text-xs tracking-[0.2em] text-violet-500 dark:text-violet-400">社交媒体</p>
          <p className="mt-3 text-sm font-medium text-zinc-900 transition-colors group-hover:text-violet-700 dark:text-zinc-100 dark:group-hover:text-violet-300">
            {DEFAULT_SOCIAL_LABEL}
          </p>
        </a>
      </div>
    </section>
  )
}

export default Contact
