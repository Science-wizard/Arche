import React, { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { DraftingCompass, Menu, X } from 'lucide-react'
import Home from './pages/Home'
import Learn from './pages/Learn'
import Atlas from './pages/Atlas'
import Lab from './pages/Lab'
import Studio from './pages/Studio'
import Journey from './pages/Journey'
import { ProgressProvider, useProgress } from './store'
import { ScaleBar } from './components/ui'

type View = 'home' | 'learn' | 'atlas' | 'lab' | 'studio' | 'journey'
const NAV: { id: View; label: string; no: string }[] = [
  { id: 'home', label: 'Entrance', no: '01' },
  { id: 'learn', label: 'Learn', no: '02' },
  { id: 'atlas', label: 'Atlas', no: '04' },
  { id: 'lab', label: 'Laboratory', no: '09' },
  { id: 'studio', label: 'Studio', no: '07' },
  { id: 'journey', label: 'Journey', no: '15' },
]

function Shell() {
  const [view, setView] = useState<View>('home')
  const [opt, setOpt] = useState<any>({})
  const [menu, setMenu] = useState(false)
  const [bp, setBp] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { p } = useProgress()

  const go = useCallback((v: View, o?: any) => {
    setView(v); setOpt(o ?? {}); setMenu(false)
    window.scrollTo({ top: 0, behavior: 'instant' as any })
  }, [])

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', on, { passive: true }); on()
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <div className={`min-h-screen bg-obsidian text-stone transition-colors duration-500 ${bp ? 'blueprint-mode' : ''}`}>
      {/* nav */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'bg-obsidian/92 backdrop-blur-md border-b border-line' : 'bg-gradient-to-b from-obsidian/80 to-transparent'}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 h-[68px] flex items-center justify-between gap-4">
          <button onClick={() => go('home')} className="flex items-center gap-3 group" aria-label="ARCHÉ home">
            <svg width="34" height="34" viewBox="0 0 100 100" aria-hidden className="group-hover:rotate-[8deg] transition"><rect width="100" height="100" fill="#171816" stroke="rgba(233,228,218,.35)" /><path d="M50 16 L84 78 L68 78 L50 40 L32 78 L16 78 Z" fill="#B86F50" /><rect x="22" y="82" width="56" height="4" fill="#E9E4DA" /></svg>
            <span className="text-left leading-none">
              <span className="font-serif text-2xl tracking-[0.14em] text-warmwhite block">ARCHÉ</span>
              <span className="font-mono text-[8px] tracking-[0.32em] text-stone/55 uppercase">{bp ? 'Blueprint Edition' : 'Art · Science · Engineering'}</span>
            </span>
          </button>
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {NAV.map(n => (
              <button key={n.id} onClick={() => go(n.id)} className={`px-4 py-2 font-mono text-[11px] tracking-[0.18em] uppercase transition relative ${view === n.id ? 'text-terracotta' : 'text-stone/75 hover:text-warmwhite'}`}>
                <span className="text-[9px] text-stone/40 mr-1.5">{n.no}</span>{n.label}
                {view === n.id && <motion.span layoutId="navline" className="absolute inset-x-3 -bottom-0.5 h-px bg-terracotta" />}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2.5">
            {p.doneLessons.length > 0 && <button onClick={() => go('journey')} className="hidden md:flex font-mono text-[10px] tracking-widest text-sage border border-sage/40 rounded-full px-3 py-1.5 items-center gap-1.5 hover:bg-sage/10 transition" title="Your progress">● {p.doneLessons.length} LESSONS</button>}
            <button onClick={() => setBp(!bp)} aria-pressed={bp} className={`flex items-center gap-2 px-3.5 py-2 rounded-full border font-mono text-[10px] tracking-widest uppercase transition ${bp ? 'bg-warmwhite text-obsidian border-warmwhite' : 'border-stone/35 text-stone/85 hover:border-terracotta hover:text-terracotta'}`}>
              <DraftingCompass size={13} /> <span className="hidden sm:inline">Blueprint</span>
            </button>
            <button className="lg:hidden p-2 text-stone" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'}>{menu ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
        <AnimatePresence>{menu && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden bg-obsidian/97 border-b border-line backdrop-blur" aria-label="Mobile">
            <div className="px-6 py-4 space-y-1">
              {NAV.map(n => <button key={n.id} onClick={() => go(n.id)} className={`w-full text-left py-3 font-serif text-2xl flex items-baseline gap-3 ${view === n.id ? 'text-terracotta' : 'text-stone/85'}`}><span className="font-mono text-[10px] text-stone/40">{n.no}</span>{n.label}</button>)}
            </div>
          </motion.nav>)}
        </AnimatePresence>
      </header>

      <main>
        <AnimatePresence mode="wait">
          <motion.div key={view + JSON.stringify(opt)} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.38 }}>
            {view === 'home' && <Home go={go} />}
            {view === 'learn' && <Learn go={go} key={`learn-${opt.level ?? ''}-${opt.tab ?? ''}`} initialLevel={opt.level} initialTab={opt.tab} />}
            {view === 'atlas' && <Atlas go={go} key={`atlas-${opt.name ?? ''}`} initialName={opt.name} />}
            {view === 'lab' && <Lab go={go} key={`lab-${opt.tab ?? 'geometry'}`} initialTab={opt.tab} />}
            {view === 'studio' && <Studio go={go} key={`studio-${opt.tab ?? 'projects'}`} initialTab={opt.tab} />}
            {view === 'journey' && <Journey go={go} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="border-t border-line bg-charcoal/70">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
          <div className="flex flex-wrap justify-between gap-10">
            <div className="max-w-sm">
              <p className="font-serif text-3xl text-warmwhite">ARCHÉ <span className="font-corm italic text-terracotta text-2xl">— shaped spaces.</span></p>
              <p className="text-sm text-muted leading-relaxed mt-3">An immersive, interactive architectural education platform — from first shelter to structural engineering, world atlas to design studio. Curiosity becomes architectural understanding.</p>
              <div className="mt-5"><ScaleBar label="ARCHÉ DRAWING OFFICE · SCALE BAR" /></div>
            </div>
            <nav className="grid grid-cols-2 gap-x-14 gap-y-2.5 text-sm" aria-label="Footer">
              {NAV.map(n => <button key={n.id} onClick={() => go(n.id)} className="text-left text-stone/70 hover:text-terracotta transition py-0.5"><span className="font-mono text-[9px] text-stone/40 mr-2">{n.no}</span>{n.label}</button>)}
              <button onClick={() => go('learn', { tab: 'history' })} className="text-left text-stone/70 hover:text-terracotta transition py-0.5"><span className="font-mono text-[9px] text-stone/40 mr-2">09</span>History</button>
              <button onClick={() => go('learn', { tab: 'materials' })} className="text-left text-stone/70 hover:text-terracotta transition py-0.5"><span className="font-mono text-[9px] text-stone/40 mr-2">06</span>Materials</button>
              <button onClick={() => go('studio', { tab: 'eye' })} className="text-left text-stone/70 hover:text-terracotta transition py-0.5"><span className="font-mono text-[9px] text-stone/40 mr-2">08</span>Architect’s Eye</button>
            </nav>
            <div className="font-mono text-[10px] leading-loose tracking-widest text-stone/45 uppercase">
              <p>Sheet A-101 · Rev. 01</p><p>28.61°N · 77.20°E</p><p>Progress stored locally</p><p className="text-terracotta/80">Educational models — not for construction</p>
            </div>
          </div>
          <div className="border-t border-line mt-10 pt-6 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-widest text-stone/40 uppercase">
            <span>© MMXXVI Arché — Science-Wizard</span>
            <span>Photography via Unsplash · Facts cross-checked vs standard references</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return <ProgressProvider><Shell /></ProgressProvider>
}
