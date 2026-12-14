import React, { createContext, useContext, useEffect, useState } from 'react'

export type Progress = {
  doneLessons: string[]          // `${levelId}:${lessonIdx}`
  quiz: Record<string, number>  // levelId -> best %
  bookmarks: string[]            // landmark / element names
  savedLandmarks: string[]
  studioDone: string[]
  eyeNotes: Record<string, string>
  journal: string
  visitDays: string[]            // YYYY-MM-DD
  lastLevel: string | null
}

const empty: Progress = { doneLessons: [], quiz: {}, bookmarks: [], savedLandmarks: [], studioDone: [], eyeNotes: {}, journal: '', visitDays: [], lastLevel: null }
const KEY = 'arche-progress-v1'

type Ctx = {
  p: Progress
  toggleLesson: (id: string) => void
  setQuiz: (level: string, pct: number) => void
  toggleBookmark: (name: string) => void
  toggleLandmark: (name: string) => void
  toggleStudio: (code: string) => void
  setEye: (k: string, v: string) => void
  setJournal: (v: string) => void
  setLastLevel: (id: string) => void
  reset: () => void
}
const ProgressCtx = createContext<Ctx | null>(null)

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [p, setP] = useState<Progress>(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) return { ...empty, ...JSON.parse(raw) } } catch {}
    return empty
  })
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(p)) } catch {} }, [p])
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10)
    setP(prev => prev.visitDays.includes(today) ? prev : { ...prev, visitDays: [...prev.visitDays, today] })
  }, [])

  const toggle = (arr: string[], v: string) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]
  const value: Ctx = {
    p,
    toggleLesson: id => setP(prev => ({ ...prev, doneLessons: toggle(prev.doneLessons, id) })),
    setQuiz: (level, pct) => setP(prev => ({ ...prev, quiz: { ...prev.quiz, [level]: Math.max(pct, prev.quiz[level] ?? 0) } })),
    toggleBookmark: name => setP(prev => ({ ...prev, bookmarks: toggle(prev.bookmarks, name) })),
    toggleLandmark: name => setP(prev => ({ ...prev, savedLandmarks: toggle(prev.savedLandmarks, name) })),
    toggleStudio: code => setP(prev => ({ ...prev, studioDone: toggle(prev.studioDone, code) })),
    setEye: (k, v) => setP(prev => ({ ...prev, eyeNotes: { ...prev.eyeNotes, [k]: v } })),
    setJournal: v => setP(prev => ({ ...prev, journal: v })),
    setLastLevel: id => setP(prev => ({ ...prev, lastLevel: id })),
    reset: () => setP(empty),
  }
  return <ProgressCtx.Provider value={value}>{children}</ProgressCtx.Provider>
}

export function useProgress() {
  const c = useContext(ProgressCtx)
  if (!c) throw new Error('useProgress outside provider')
  return c
}

export function streakOf(days: string[]): number {
  if (!days.length) return 0
  const set = new Set(days)
  let streak = 0
  const d = new Date()
  const iso = (x: Date) => x.toISOString().slice(0, 10)
  if (!set.has(iso(d))) d.setDate(d.getDate() - 1)
  while (set.has(iso(d))) { streak++; d.setDate(d.getDate() - 1) }
  return streak
}
