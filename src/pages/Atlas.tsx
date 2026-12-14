import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Bookmark, Check, MapPin, Search } from 'lucide-react'
import { LANDMARKS } from '../data/content'
import { Reveal, SectionHead, Tag, ScaleBar } from '../components/ui'
import { useProgress } from '../store'
import type { Go } from './Home'

const EYE_PROMPTS = [
  'Dominant geometric form — name it in one word.',
  'Where is the structure hiding? Trace one load path.',
  'Solid vs void: estimate the ratio from the photo.',
  'What would you improve, and what would it cost the idea?',
]

export default function Atlas({ go, initialName }: { go: Go; initialName?: string }) {
  const [q, setQ] = useState('')
  const [region, setRegion] = useState<'All' | 'India' | 'World'>('All')
  const [selected, setSelected] = useState<string | null>(initialName ?? null)
  const { p, toggleLandmark, setEye } = useProgress()
  const lm = LANDMARKS.find(x => x.name === selected)

  const list = useMemo(() => LANDMARKS.filter(x => {
    const inRegion = region === 'All' || (region === 'India' ? x.place.includes('India') : !x.place.includes('India'))
    const hay = `${x.name} ${x.place} ${x.style} ${x.architect}`.toLowerCase()
    return inRegion && hay.includes(q.toLowerCase())
  }), [q, region])

  if (lm) {
    const fields: [string, string][] = [
      ['Architect / Builder', lm.architect], ['Location', lm.place], ['Built', lm.year], ['Style', lm.style],
      ['Structural System', lm.system], ['Materials', lm.materials], ['Geometry', lm.geometry],
    ]
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24">
        <button onClick={() => setSelected(null)} className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-stone/60 hover:text-terracotta uppercase transition"><ArrowLeft size={13} /> Atlas Index</button>
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 mt-8">
          <div>
            <div className="sheet relative border border-line p-2 bg-charcoal">
              <img src={lm.img} alt={`${lm.name}, ${lm.place}`} className="w-full h-[420px] md:h-[520px] object-cover img-tone" />
              <span className="absolute top-5 left-5 font-mono text-[10px] tracking-[0.25em] bg-obsidian/85 text-terracotta px-3 py-1.5">{lm.motif}</span>
              <span className="absolute bottom-5 right-5"><ScaleBar label="N.T.S. — NOT TO SCALE" /></span>
            </div>
            <p className="text-sm text-muted mt-4 leading-relaxed">Photography shown is illustrative atmosphere via Unsplash unless the building itself; the dissection — system, geometry, materials — is the lesson. Verify visits in person: no screen replaces standing there.</p>
            <div className="border border-line bg-charcoal/70 rounded-2xl p-6 mt-6">
              <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta uppercase">Architect’s Eye · 60-second analysis</p>
              <div className="space-y-4 mt-4">
                {EYE_PROMPTS.map((pr, i) => (
                  <label key={i} className="block">
                    <span className="text-sm text-stone/85">{i + 1}. {pr}</span>
                    <input value={p.eyeNotes[`atlas-${lm.name}-${i}`] ?? ''} onChange={e => setEye(`atlas-${lm.name}-${i}`, e.target.value)} placeholder="Your observation…" className="mt-1.5 w-full bg-obsidian border border-stone/20 rounded-lg px-4 py-2.5 text-sm text-warmwhite placeholder:text-stone/35 focus:border-terracotta outline-none" />
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.3em] text-terracotta uppercase flex items-center gap-2"><MapPin size={12} /> {lm.place} · {lm.year}</p>
            <h1 className="font-serif text-5xl md:text-6xl text-warmwhite mt-3 leading-[1.02]">{lm.name}</h1>
            <p className="font-corm italic text-2xl text-terracotta mt-3">{lm.style}</p>
            <button onClick={() => toggleLandmark(lm.name)} className={`mt-5 px-5 py-2.5 rounded-full border font-mono text-[11px] tracking-widest uppercase flex items-center gap-2 transition ${p.savedLandmarks.includes(lm.name) ? 'bg-terracotta text-white border-terracotta' : 'border-stone/30 text-stone/85 hover:border-terracotta hover:text-terracotta'}`}>
              <Bookmark size={13} fill={p.savedLandmarks.includes(lm.name) ? 'currentColor' : 'none'} /> {p.savedLandmarks.includes(lm.name) ? 'Saved to Journey' : 'Save Landmark'}
            </button>
            <div className="mt-8 border border-line rounded-2xl overflow-hidden">
              {fields.map(([k, v], i) => (
                <div key={k} className={`grid grid-cols-[130px_1fr] gap-4 px-5 py-3.5 text-sm ${i % 2 ? 'bg-charcoal/80' : 'bg-charcoal/40'}`}>
                  <span className="font-mono text-[10px] tracking-widest text-stone/55 uppercase pt-0.5">{k}</span>
                  <span className="text-stone/90 leading-relaxed">{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 border-l-2 border-terracotta bg-terracotta/8 rounded-r-xl p-5">
              <p className="font-mono text-[10px] tracking-[0.25em] text-terracotta uppercase">The one decision</p>
              <p className="font-serif text-xl text-warmwhite mt-2 leading-snug">{lm.insight}</p>
            </div>
            <p className="text-muted leading-relaxed mt-5"><b className="text-warmwhite font-mono text-[10px] tracking-widest block mb-1.5">SIGNIFICANCE</b>{lm.significance}</p>
            <button onClick={() => go('studio', { tab: 'eye' })} className="mt-7 px-5 py-2.5 border border-terracotta/60 text-terracotta font-mono text-[11px] tracking-widest uppercase hover:bg-terracotta hover:text-white transition">Analyse a building yourself → Architect’s Eye</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24">
      <SectionHead no="11" kicker="World Architecture Atlas" title={<>Read buildings like<br /><span className="font-corm italic text-terracotta">drawings.</span></>} sub="Fifteen landmarks, one analytical sheet each: architect, system, geometry, materials, the defining decision, and why history kept them. Search a place, filter India/world, open, dissect." />
      <div className="flex flex-wrap items-center gap-3 mt-10">
        <label className="flex items-center gap-2 bg-charcoal border border-stone/25 rounded-full px-4 py-2.5 flex-1 min-w-[240px] focus-within:border-terracotta">
          <Search size={15} className="text-stone/50" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search Taj, Gehry, marble, Delhi…" aria-label="Search landmarks" className="bg-transparent outline-none flex-1 text-warmwhite placeholder:text-stone/40 text-sm" />
        </label>
        {(['All', 'India', 'World'] as const).map(r => <button key={r} onClick={() => setRegion(r)} className={`px-4 py-2 rounded-full border font-mono text-[11px] tracking-widest uppercase ${region === r ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80'}`}>{r}</button>)}
        <span className="font-mono text-[11px] text-stone/50">{list.length} PLATES</span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-9">
        <AnimatePresence>
          {list.map((x, i) => (
            <motion.div key={x.name} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.04 }}>
              <div className="group border border-line bg-charcoal overflow-hidden hover:border-terracotta/60 transition h-full flex flex-col">
                <button onClick={() => { setSelected(x.name); window.scrollTo({ top: 0 }) }} className="text-left flex flex-col flex-1">
                  <span className="relative block h-52 overflow-hidden">
                    <img src={x.img} alt={x.name} loading="lazy" className="w-full h-full object-cover img-tone group-hover:scale-105 transition duration-700" />
                    <span className="absolute top-3 left-3 font-mono text-[9px] tracking-[0.25em] bg-obsidian/85 text-terracotta px-2 py-1">{x.motif}</span>
                    {p.savedLandmarks.includes(x.name) && <span className="absolute top-3 right-3 bg-terracotta text-white p-1.5 rounded-full"><Check size={12} /></span>}
                  </span>
                  <span className="p-5 block flex-1">
                    <span className="flex items-baseline justify-between gap-2"><span className="font-serif text-2xl text-warmwhite group-hover:text-terracotta transition">{x.name}</span><span className="font-mono text-[10px] text-stone/50">{x.year.split('–')[0]}</span></span>
                    <span className="font-mono text-[10px] tracking-widest text-stone/50 uppercase block mt-1">{x.place}</span>
                    <span className="text-sm text-muted block mt-2.5 leading-relaxed line-clamp-2">{x.insight}</span>
                    <span className="flex flex-wrap gap-1.5 mt-3"><Tag>{x.style}</Tag></span>
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {!list.length && <p className="text-muted mt-10">No landmark matches. Try “India”, “dome”, or an architect’s name.</p>}
      <Reveal><p className="font-mono text-[10px] tracking-[0.2em] text-stone/40 mt-10">PLATES A-01 → A-15 · PHOTOGRAPHY: UNSPLASH (ILLUSTRATIVE) · FACTS: STANDARD REFERENCES — UNESCO, SOM, FOUNDATION DOCUMENTATION</p></Reveal>
    </div>
  )
}
