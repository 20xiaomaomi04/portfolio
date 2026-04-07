import { NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'rounded-full px-3.5 py-1.5 text-sm transition-all duration-200',
    isActive
      ? 'bg-gradient-to-r from-violet-600 to-violet-700 text-white shadow-md shadow-violet-500/25 ring-1 ring-white/20 dark:from-violet-500 dark:to-violet-700 dark:ring-violet-400/30'
      : 'text-zinc-600 hover:bg-violet-100/60 hover:text-violet-900 dark:text-zinc-400 dark:hover:bg-violet-950/60 dark:hover:text-violet-100',
  ].join(' ')

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/75 shadow-sm shadow-violet-500/5 backdrop-blur-xl dark:border-white/5 dark:bg-zinc-950/75 dark:shadow-black/20">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
        <NavLink
          to="/"
          className="text-sm font-semibold tracking-tight text-zinc-900 transition-colors duration-200 hover:text-violet-700 dark:text-zinc-100 dark:hover:text-violet-300"
        >
          作品集
        </NavLink>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <nav className="flex flex-wrap items-center gap-1 sm:gap-2" aria-label="主导航">
            <NavLink to="/" end className={navLinkClass}>
              首页
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              关于我
            </NavLink>
            <NavLink to="/projects" className={navLinkClass}>
              项目
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              联系
            </NavLink>
            <NavLink to="/profile" className={navLinkClass}>
              资料
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
