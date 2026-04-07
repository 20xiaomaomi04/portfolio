import Hero from '../components/Hero'

function HomePage() {
  return (
    <div className="home-hero-bg relative -mx-4 overflow-hidden px-4 py-12 sm:-mx-8 sm:px-8 sm:py-20">
      {/* 最远层 z-0：基础渐变（略压对比，让中层玻璃更「浮」在上面） */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-slate-100/95 via-violet-100/45 to-sky-100/35 dark:from-zinc-950 dark:via-violet-950/35 dark:to-slate-950"
        aria-hidden
      />
      {/* 左上光斑：柔边 + 强模糊，约 18–22% 视觉权重 */}
      <div
        className="pointer-events-none absolute -left-28 top-0 z-0 h-[min(58vh,30rem)] w-[min(92vw,38rem)] rounded-full bg-gradient-to-br from-violet-400/20 to-transparent blur-[80px] dark:from-violet-500/14"
        aria-hidden
      />
      {/* 右下光斑 */}
      <div
        className="pointer-events-none absolute -right-24 bottom-0 z-0 h-[min(52vh,26rem)] w-[min(88vw,34rem)] rounded-full bg-gradient-to-tl from-sky-400/18 to-transparent blur-[88px] dark:from-sky-500/11"
        aria-hidden
      />
      {/* 边缘轻 vignette：强化「景深」，不抢主内容 */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_85%_70%_at_50%_45%,transparent_20%,rgba(15,23,42,0.04)_100%)] dark:bg-[radial-gradient(ellipse_85%_70%_at_50%_45%,transparent_25%,rgba(0,0,0,0.35)_100%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-5xl animate-hero-in">
        <Hero />
      </div>
    </div>
  )
}

export default HomePage
