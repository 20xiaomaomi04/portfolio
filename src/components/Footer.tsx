function Footer() {
  return (
    <footer className="border-t border-violet-200/30 bg-transparent py-10 text-center text-xs text-zinc-500 dark:border-violet-500/15 dark:text-zinc-500">
      <p>
        个人作品集 ·{' '}
        <code className="rounded bg-violet-100/80 px-1.5 py-0.5 font-mono text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
          npm run dev
        </code>{' '}
        /{' '}
        <code className="rounded bg-violet-100/80 px-1.5 py-0.5 font-mono text-violet-700 dark:bg-violet-950/50 dark:text-violet-300">
          npm run build
        </code>
      </p>
    </footer>
  )
}

export default Footer
