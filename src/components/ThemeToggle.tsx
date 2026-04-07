import { useLayoutEffect, useState } from 'react'

const STORAGE_KEY = 'portfolio-theme'

function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useLayoutEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = stored === 'dark' || (stored !== 'light' && prefersDark)
    setDark(isDark)
    document.documentElement.classList.toggle('dark', isDark)
  }, [])

  const toggle = () => {
    setDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light')
      return next
    })
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-200/60 bg-white/80 text-violet-700 transition-all duration-150 hover:scale-105 hover:border-violet-400/60 hover:shadow-md hover:shadow-violet-500/15 dark:border-violet-500/30 dark:bg-zinc-900/80 dark:text-violet-300 dark:hover:border-violet-400/50"
      aria-label={dark ? '切换为浅色' : '切换为深色'}
      title="主题"
    >
      {dark ? (
        <span className="text-base leading-none" aria-hidden>
          ☀
        </span>
      ) : (
        <span className="text-base leading-none" aria-hidden>
          ☾
        </span>
      )}
    </button>
  )
}

export default ThemeToggle
