import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import {
  USER_PROFILE_STORAGE_KEY,
  loadUserProfile,
} from '../lib/userProfileStorage'
import type { UserProfile } from '../lib/userProfileStorage'
import type { MainLayoutContextValue } from '../types/layoutContext'

export function MainLayout() {
  const [contactProfile, setContactProfile] = useState<UserProfile>(() => loadUserProfile())

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === USER_PROFILE_STORAGE_KEY || e.key === null) {
        setContactProfile(loadUserProfile())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const contextValue: MainLayoutContextValue = {
    contactProfile,
    setContactProfile,
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-zinc-100/90 via-indigo-50/30 to-zinc-50 dark:from-zinc-950 dark:via-indigo-950/20 dark:to-zinc-950">
      {/* 最远层：全站环境光斑（低对比、强模糊 → 退到画面深处） */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        <div className="absolute left-[-22%] top-[4%] h-[30rem] w-[30rem] rounded-full bg-violet-400/12 blur-[120px] dark:bg-violet-600/8" />
        <div className="absolute right-[-18%] top-[32%] h-[24rem] w-[24rem] rounded-full bg-sky-400/10 blur-[110px] dark:bg-sky-600/7" />
        <div className="absolute bottom-[4%] left-[18%] h-[22rem] w-[22rem] rounded-full bg-violet-300/9 blur-[118px] dark:bg-violet-700/7" />
      </div>
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />
        <main className="animate-fade-in flex-1 px-4 py-12 sm:px-8 sm:py-20">
          <Outlet context={contextValue} />
        </main>
        <Footer />
      </div>
    </div>
  )
}
