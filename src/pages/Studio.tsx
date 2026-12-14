import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Eye, PencilRuler, RotateCcw } from 'lucide-react'
import { IMG, STUDIO } from '../data/content'
import { Reveal, SectionHead, Kicker, Tag } from '../components/ui'
import { useProgress } from '../store'
import type { Go } from './Home'

function loadSteps(): Record<string, boolean> {
  try { return JSON.parse(localStorage.getItem('arche-studio-steps') || '{}') } catch { return {} }
}

const EYE_BUILDINGS = [
  { id: 'curve', name: 'Curved Shell Façade', img: IMG.curves, note: 'Freeform surface — what geometry generates this?', marks: [{ x: '24%', y: '30%', label: 'Continuous curved skin' }, { x: '58%', y: '55%', label: 'Ribbon openings follow form' }, { x: '78%', y: '22%', label: 'Structure hidden behind surface' }] },
  { id: 'taj', name: 'Taj Mahal, Agra', img: IMG.taj, note: 'Symmetry as theology and engineering at once.', marks: [{ x: '50%', y: '26%', label: 'Double dome on drum' }, { x: '18%', y: '40%', label: 'Minaret — tilted outward' }, { x: '50%', y: '72%', label: 'Charbagh axis + pool' }] },
  { id: 'colosseum', name: 'Colosseum, Rome', img: IMG.colosseum, note: 'Arches that are both structure and ornament.', marks: [{ x: '32%', y: '42%', label: 'Tiered arcades = load paths' }, { x: '66%', y: '58%', label: 'Travertine + concrete vaults' }, { x: '50%', y: '24%', label: 'Elliptical amphitheatre section' }] },
  { id: 'concrete', name: 'Monumental Concrete', img: IMG.concrete, note: 'Mass, shadow and repetition at civic scale.', marks: [{ x: '40%', y: '34%', label: 'Deep reveals carve shadow' }, { x: '64%', y: '62%', label: 'Repeated bay rhythm' }, { x: '22%', y: '70%', label: 'Plinth / ground relationship' }] },
]
const EYE_QS = [
  'What is the dominant geometric form?', 'What materials can you identify — and what do they communicate?',
  'Where are the structural elements? Trace one load path.', 'How does the building interact with natural light?',
  'Solid vs void — what is the ratio, and where does it change?', 'How is the facade organised (rhythm, hierarchy, emphasis)?',
  'What style does it resemble — by traits, not vibes?', 'How might people move through this space?',
  'What climate/environmental conditions shaped it?', 'What could be improved — and what would the improvement cost the idea?',
]

export default function Studio({ go, initialTab }: { go: Go; initialTab?: string }) {
  const [tab, setTab] = useState(initialTab === 'eye' ? 'eye' : 'projects')
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24">
      <SectionHead no="07" kicker="The Design Studio" title={<>From knowing<br /><span className="font-corm italic text-terracotta">to designing.</span></>} sub="Six escalating briefs with constraints, workflows and a critic’s checklist — plus the Architect’s Eye, ARCHÉ’s signature observation ritual. Check steps off; finish a project and it lands on your Journey." />
      <div className="flex gap-2 mt-10">
        <button onClick={() => setTab('projects')} className={`px-5 py-2 rounded-full border font-mono text-[11px] tracking-widest uppercase flex items-center gap-2 ${tab === 'projects' ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80'}`}><PencilRuler size={13} /> Studio Projects</button>
        <button onClick={() => setTab('eye')} className={`px-5 py-2 rounded-full border font-mono text-[11px] tracking-widest uppercase flex items-center gap-2 ${tab === 'eye' ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80'}`}><Eye size={13} /> Architect’s Eye</button>
      </div>
      {tab === 'projects' ? <Projects go={go} /> : <EyeTab go={go} />}
    </div>
  )
}

function Projects({ go }: { go: Go }) {
  const { p, toggleStudio } = useProgress()
  const [steps, setSteps] = useState<Record<string, boolean>>(loadSteps)
  const [open, setOpen] = useState<string | null>('P.01')
  useEffect(() => { try { localStorage.setItem('arche-studio-steps', JSON.stringify(steps)) } catch {} }, [steps])
  const toggleStep = (k: string) => setSteps(s => ({ ...s, [k]: !s[k] }))
  return (
    <div className="mt-10 space-y-4">
      {STUDIO.map((pr, i) => {
        const doneCount = pr.workflow.filter((_, wi) => steps[`${pr.code}:${wi}`]).length
        const isDone = p.studioDone.includes(pr.code)
        return (
          <Reveal key={pr.code} delay={Math.min(i * 0.04, 0.15)}>
            <div className={`border rounded-2xl overflow-hidden transition ${isDone ? 'border-sage/50 bg-sage/5' : 'border-line bg-charcoal/70'}`}>
              <button onClick={() => setOpen(open === pr.code ? null : pr.code)} className="w-full text-left p-6 flex flex-wrap items-center gap-4" aria-expanded={open === pr.code}>
                <span className="font-mono text-terracotta text-sm w-12">{pr.code}</span>
                <span className="flex-1 min-w-[200px]">
                  <span className="font-serif text-2xl md:text-3xl text-warmwhite block">{pr.title}</span>
                  <span className="text-sm text-muted block mt-0.5">{doneCount}/{pr.workflow.length} workflow steps ticked</span>
                </span>
                {isDone ? <Tag tone="sage"><Check size={11} /> Completed</Tag> : <Tag>{pr.learn.length} skills</Tag>}
                <ArrowRight size={17} className={`text-stone/50 transition ${open === pr.code ? 'rotate-90' : ''}`} />
              </button>
              <AnimatePresence>{open === pr.code && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="px-6 pb-6 grid lg:grid-cols-2 gap-8 border-t border-line pt-6">
                    <div>
                      <p className="text-stone/90 leading-relaxed">{pr.brief}</p>
                      <p className="font-mono text-[10px] tracking-[0.25em] text-bronze uppercase mt-5 mb-2">Constraints — non-negotiable</p>
                      <ul className="space-y-1.5 text-sm text-stone/85">{pr.constraints.map(c => <li key={c} className="flex gap-2"><span className="text-terracotta">▸</span>{c}</li>)}</ul>
                      <p className="font-mono text-[10px] tracking-[0.25em] text-sage uppercase mt-5 mb-2">You will learn</p>
                      <div className="flex flex-wrap gap-1.5">{pr.learn.map(l => <Tag key={l} tone="sage">{l}</Tag>)}</div>
                      <p className="border-l-2 border-terracotta bg-terracotta/8 rounded-r-lg px-4 py-3 text-sm mt-6 text-stone/90"><span className="font-mono text-[10px] tracking-widest text-terracotta block">CRITIC’S CRITERION</span>{pr.criteria}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.25em] text-terracotta uppercase mb-3">Recommended workflow — tick as you go (saved)</p>
                      <div className="space-y-2">
                        {pr.workflow.map((w, wi) => {
                          const k = `${pr.code}:${wi}`; const on = !!steps[k]
                          return <button key={k} onClick={() => toggleStep(k)} className={`w-full flex items-center gap-3 text-left px-4 py-3 rounded-lg border text-sm transition ${on ? 'border-sage/60 bg-sage/10 text-stone/60 line-through' : 'border-stone/20 text-stone/90 hover:border-terracotta/50'}`}>
                            <span className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${on ? 'bg-sage border-sage text-white' : 'border-stone/40'}`}>{on && <Check size={12} />}</span>{w}
                          </button>
                        })}
                      </div>
                      <div className="flex flex-wrap gap-3 mt-5">
                        <button onClick={() => toggleStudio(pr.code)} className={`px-5 py-2.5 font-mono text-[11px] tracking-widest uppercase flex items-center gap-2 ${isDone ? 'bg-sage text-white' : 'bg-terracotta text-white hover:bg-[#96543c]'}`}>{isDone ? <><Check size={13} /> Project Complete</> : 'Mark Project Complete'}</button>
                        <button onClick={() => { pr.workflow.forEach((_, wi) => setSteps(s => ({ ...s, [`${pr.code}:${wi}`]: false }))) }} className="px-4 py-2.5 border border-stone/25 text-stone/70 font-mono text-[11px] tracking-widest uppercase flex items-center gap-2 hover:border-terracotta hover:text-terracotta"><RotateCcw size={12} /> Reset steps</button>
                        <button onClick={() => go('lab')} className="px-4 py-2.5 border border-stone/25 text-stone font-mono text-[11px] tracking-widest uppercase hover:border-terracotta hover:text-terracotta">Open Lab tools</button>
                      </div>
                    </div>
                  </div>
                </motion.div>)}
              </AnimatePresence>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}

function EyeTab({ go }: { go: Go }) {
  const { p, setEye } = useProgress()
  const [bId, setBId] = useState('taj')
  const [reveal, setReveal] = useState(false)
  const b = EYE_BUILDINGS.find(x => x.id === bId)!
  const answered = EYE_QS.filter((_, i) => (p.eyeNotes[`eye-${bId}-${i}`] ?? '').trim().length > 3).length
  return (
    <div className="mt-10">
      <div className="grid md:grid-cols-3 gap-3 text-sm">
        {[['01 · OBSERVE', 'List only what is visible: forms, materials, openings, shadows. No opinions yet.'], ['02 · INTERPRET', 'Connect: that dome needs a drum; this screen is climate + privacy — reasons, not adjectives.'], ['03 · EVALUATE', 'What works, what fails, what to improve — and what the improvement would cost the idea.']].map(([t, d]) => (
          <div key={t} className="border border-line bg-charcoal/70 rounded-xl p-5"><p className="font-mono text-[11px] tracking-[0.25em] text-terracotta">{t}</p><p className="text-muted mt-2 leading-relaxed">{d}</p></div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mt-8">
        {EYE_BUILDINGS.map(x => <button key={x.id} onClick={() => { setBId(x.id); setReveal(false) }} className={`px-4 py-2 rounded-full border font-mono text-[11px] ${bId === x.id ? 'bg-terracotta border-terracotta text-white' : 'border-stone/25 text-stone/80'}`}>{x.name.toUpperCase()}</button>)}
      </div>
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 mt-6">
        <div>
          <div className="sheet relative border border-line p-2 bg-charcoal">
            <img src={b.img} alt={b.name} className="w-full h-[400px] md:h-[480px] object-cover img-tone" />
            <AnimatePresence>{reveal && b.marks.map((m, i) => (
              <motion.span key={i} initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }} transition={{ delay: i * 0.15 }} className="absolute" style={{ left: m.x, top: m.y }}>
                <span className="flex items-center gap-2 -translate-x-1/2 -translate-y-1/2">
                  <span className="w-7 h-7 rounded-full bg-terracotta text-white font-mono text-xs flex items-center justify-center border-2 border-obsidian shadow-lg">{i + 1}</span>
                  <span className="hidden md:block bg-obsidian/90 text-warmwhite font-mono text-[10px] px-2 py-1 rounded whitespace-nowrap">{m.label}</span>
                </span>
              </motion.span>))}
            </AnimatePresence>
            <span className="absolute bottom-4 left-4 font-mono text-[10px] bg-obsidian/85 text-stone/80 px-3 py-1.5 tracking-widest">{b.name.toUpperCase()}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-4">
            <button onClick={() => setReveal(!reveal)} className={`px-5 py-2.5 font-mono text-[11px] tracking-widest uppercase flex items-center gap-2 ${reveal ? 'bg-sage text-white' : 'bg-terracotta text-white'}`}><Eye size={13} /> {reveal ? 'Hide annotations' : 'Reveal annotations'}</button>
            <span className="font-mono text-[11px] text-stone/60">{answered}/10 OBSERVATIONS WRITTEN {answered === 10 ? '— EYE TRAINED ✓' : ''}</span>
          </div>
          <div className="h-1.5 bg-stone/10 rounded mt-3 overflow-hidden"><div className="h-full bg-terracotta transition-all" style={{ width: `${answered * 10}%` }} /></div>
          <p className="font-corm italic text-xl text-stone/80 mt-4">“{b.note}”</p>
        </div>
        <div className="border border-line bg-charcoal/70 rounded-2xl p-6">
          <Kicker>Guided visual analysis</Kicker>
          <div className="space-y-4 mt-4 max-h-[560px] overflow-y-auto pr-1">
            {EYE_QS.map((qq, i) => (
              <label key={i} className="block">
                <span className="text-sm font-medium text-warmwhite">{i + 1}. {qq}</span>
                <textarea value={p.eyeNotes[`eye-${bId}-${i}`] ?? ''} onChange={e => setEye(`eye-${bId}-${i}`, e.target.value)} rows={2} placeholder="Observe, then interpret…" className="mt-1.5 w-full bg-obsidian border border-stone/20 rounded-lg px-3.5 py-2.5 text-sm text-warmwhite placeholder:text-stone/35 focus:border-terracotta outline-none resize-none" />
              </label>
            ))}
          </div>
          <p className="text-xs text-muted mt-4">Answers save automatically to your Journey. Ugly first drafts are the curriculum — observation is a muscle.</p>
          <button onClick={() => go('atlas')} className="mt-4 px-4 py-2 border border-terracotta/60 text-terracotta font-mono text-[10px] tracking-widest uppercase hover:bg-terracotta hover:text-white transition">Apply to all 15 landmarks →</button>
        </div>
      </div>
    </div>
  )
}
