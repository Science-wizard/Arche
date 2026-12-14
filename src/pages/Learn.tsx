import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, Check, ChevronDown, Eye, FlaskConical, GraduationCap, Lightbulb, DraftingCompass, Image as ImageIcon, Globe2, Building2, Hammer, Sun } from 'lucide-react'
import { LEVELS, ELEMENTS, WORLD_HISTORY, INDIA_HISTORY, STYLES, SOFTWARE, type Level } from '../data/content'
import { Reveal, SectionHead, Kicker, Tag, ScaleBar } from '../components/ui'
import { MaterialExplorer } from '../components/Labs'
import { useProgress } from '../store'
import type { Go } from './Home'

type Tab = 'levels' | 'elements' | 'history' | 'materials' | 'styles' | 'software'
const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'levels', label: 'Curriculum 00–11', icon: <GraduationCap size={14} /> },
  { id: 'elements', label: 'Elements A–Z', icon: <Building2 size={14} /> },
  { id: 'history', label: 'History Timeline', icon: <Globe2 size={14} /> },
  { id: 'materials', label: 'Materials Lab', icon: <Hammer size={14} /> },
  { id: 'styles', label: 'Styles', icon: <Eye size={14} /> },
  { id: 'software', label: 'Software Lab', icon: <DraftingCompass size={14} /> },
]

export default function Learn({ go, initialLevel, initialTab }: { go: Go; initialLevel?: string; initialTab?: string }) {
  const [tab, setTab] = useState<Tab>((initialTab as Tab) || 'levels')
  const [levelId, setLevelId] = useState<string | null>(initialLevel ?? null)
  const [lessonIdx, setLessonIdx] = useState(0)
  const { p, toggleBookmark } = useProgress()
  const level: Level | undefined = LEVELS.find(l => l.id === levelId)

  const openLevel = (id: string) => { setLevelId(id); setLessonIdx(0); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24">
      <SectionHead no="02" kicker="The Learning Universe" title={level ? level.title : <>Learn architecture<br /><span className="font-corm italic text-terracotta">in the right order.</span></>} sub={level ? level.objective : 'Twelve progressive levels, three deep lessons each, plus elements, history, materials, styles and the tools of the trade. Every lesson: intuition → definition → visual → real building → technical → exercise → mastery check.'} />

      {/* tabs */}
      <div className="flex gap-2 mt-10 overflow-x-auto pb-2 -mx-1 px-1" role="tablist" aria-label="Learning sections">
        {TABS.map(t => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => { setTab(t.id); setLevelId(null) }} className={`shrink-0 px-4 py-2 rounded-full border font-mono text-[11px] tracking-wider uppercase flex items-center gap-2 transition ${tab === t.id ? 'bg-terracotta border-terracotta text-white' : 'border-stone/25 text-stone/80 hover:border-terracotta/60'}`}>{t.icon}{t.label}</button>
        ))}
      </div>

      {tab === 'levels' && !level && <Curriculum go={go} onOpen={openLevel} />}
      {tab === 'levels' && level && (
        <LessonView go={go} level={level} idx={lessonIdx} setIdx={setLessonIdx} onBack={() => setLevelId(null)} />
      )}
      {tab === 'elements' && <ElementsTab />}
      {tab === 'history' && <HistoryTab />}
      {tab === 'materials' && (
        <div className="mt-12">
          <SectionHead no="06" kicker="Materials & Construction" title="Touch ten materials." sub="Strength, durability, sustainability and cost — scored honestly, with the warning label attached. Click a swatch; the board is the lesson." />
          <div className="mt-10"><MaterialExplorer /></div>
        </div>
      )}
      {tab === 'styles' && <StylesTab go={go} />}
      {tab === 'software' && <SoftwareTab go={go} />}
    </div>
  )
}

function Curriculum({ go, onOpen }: { go: Go; onOpen: (id: string) => void }) {
  const { p } = useProgress()
  return (
    <div className="mt-10 relative">
      <div className="absolute left-[19px] md:left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-terracotta via-bronze/40 to-transparent" aria-hidden />
      <div className="space-y-4">
        {LEVELS.map((l, i) => {
          const done = l.lessons.filter((_, li) => p.doneLessons.includes(`${l.id}:${li}`)).length
          const pct = Math.round((done / l.lessons.length) * 100)
          const quizPct = p.quiz[l.id]
          return (
            <Reveal key={l.id} delay={Math.min(i * 0.03, 0.2)}>
              <div className="relative pl-14 md:pl-20">
                <span className={`absolute left-0 top-5 w-10 md:w-14 h-10 md:h-14 rounded-full border flex items-center justify-center font-mono text-xs md:text-sm z-10 transition ${pct === 100 ? 'bg-terracotta border-terracotta text-white' : 'bg-obsidian border-stone/30 text-terracotta'}`}>{pct === 100 ? <Check size={16} /> : l.code}</span>
                <button onClick={() => onOpen(l.id)} className="group w-full text-left border border-line bg-charcoal/70 hover:border-terracotta/60 transition overflow-hidden flex flex-col md:flex-row">
                  <span className="md:w-64 h-36 md:h-auto shrink-0 overflow-hidden relative block">
                    <img src={l.img} alt={l.title} loading="lazy" className="w-full h-full object-cover img-tone group-hover:scale-105 transition duration-700" />
                    <span className="absolute bottom-2 left-2 font-mono text-[9px] bg-obsidian/85 text-stone/80 px-2 py-0.5 tracking-widest">LEVEL {l.code}</span>
                  </span>
                  <span className="flex-1 p-6">
                    <span className="flex flex-wrap items-center gap-3">
                      <h3 className="font-serif text-2xl md:text-3xl text-warmwhite group-hover:text-terracotta transition">{l.title}</h3>
                      {quizPct !== undefined && <Tag tone={quizPct >= 66 ? 'sage' : 'terra'}>Quiz {quizPct}%</Tag>}
                    </span>
                    <span className="block text-muted mt-1.5 leading-relaxed text-[15px]">{l.objective}</span>
                    <span className="flex flex-wrap gap-1.5 mt-3">{l.topics.slice(0, 5).map(t => <Tag key={t}>{t}</Tag>)}<Tag>+{l.topics.length - 5} more</Tag></span>
                    <span className="block h-1 bg-stone/10 rounded mt-4 overflow-hidden"><span className="block h-full bg-terracotta transition-all" style={{ width: `${pct}%` }} /></span>
                    <span className="font-mono text-[10px] tracking-widest text-stone/50 mt-2 block">{done}/{l.lessons.length} LESSONS · {l.minutes} MIN · {pct === 0 ? 'NOT STARTED' : pct === 100 ? 'COMPLETE ✓' : 'IN PROGRESS'}</span>
                  </span>
                  <span className="hidden md:flex items-center pr-6"><ArrowRight className="text-stone/40 group-hover:text-terracotta group-hover:translate-x-1 transition" /></span>
                </button>
              </div>
            </Reveal>
          )
        })}
      </div>
      <div className="flex flex-wrap gap-4 mt-10 pl-14 md:pl-20">
        <button onClick={() => go('lab')} className="px-5 py-2.5 border border-terracotta/60 text-terracotta font-mono text-[11px] tracking-widest uppercase hover:bg-terracotta hover:text-white transition flex items-center gap-2"><FlaskConical size={13} /> Try a Lab</button>
        <button onClick={() => go('atlas')} className="px-5 py-2.5 border border-stone/30 text-stone font-mono text-[11px] tracking-widest uppercase hover:border-terracotta hover:text-terracotta transition">See the Atlas</button>
      </div>
    </div>
  )
}

function LessonView({ go, level, idx, setIdx, onBack }: { go: Go; level: Level; idx: number; setIdx: (n: number) => void; onBack: () => void }) {
  const { p, toggleLesson, setQuiz, setLastLevel } = useProgress()
  const lesson = level.lessons[idx]
  const key = `${level.id}:${idx}`
  const done = p.doneLessons.includes(key)
  const [quizSel, setQuizSel] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)
  React.useEffect(() => { setLastLevel(level.id) }, [level.id])
  const score = submitted ? Math.round((level.quiz.filter((q, qi) => quizSel[qi] === q.answer).length / level.quiz.length) * 100) : null
  const steps = [
    { icon: <Lightbulb size={16} />, label: 'Step 1 · Intuition', body: lesson.intuition, tone: 'text-sage border-sage/40' },
    { icon: <BookOpen size={16} />, label: 'Step 2 · Definition', body: lesson.definition, tone: 'text-terracotta border-terracotta/40' },
    { icon: <ImageIcon size={16} />, label: 'Step 3 · Visual', body: lesson.visual, tone: 'text-bronze border-bronze/40' },
    { icon: <Building2 size={16} />, label: 'Step 4 · Real Building', body: lesson.example, tone: 'text-sage border-sage/40' },
    { icon: <DraftingCompass size={16} />, label: 'Step 5 · Technical', body: lesson.technical, tone: 'text-terracotta border-terracotta/40' },
    { icon: <Hammer size={16} />, label: 'Step 6 · Exercise', body: lesson.exercise, tone: 'text-bronze border-bronze/40' },
  ]
  const levelIdx = LEVELS.findIndex(l => l.id === level.id)
  const nextLevel = LEVELS[levelIdx + 1]
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
      <button onClick={onBack} className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-stone/60 hover:text-terracotta transition uppercase"><ArrowLeft size={13} /> All levels</button>
      <div className="relative h-52 md:h-64 mt-5 overflow-hidden border border-line sheet">
        <img src={level.img} alt={level.title} className="w-full h-full object-cover img-tone" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 p-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] text-terracotta">LEVEL {level.code} · LESSON {idx + 1} OF {level.lessons.length}</p>
            <h3 className="font-serif text-3xl md:text-4xl text-warmwhite mt-1">{lesson.title}</h3>
          </div>
          <ScaleBar />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        {level.lessons.map((ls, li) => (
          <button key={ls.title} onClick={() => { setIdx(li); setSubmitted(false); setQuizSel([]) }} className={`px-3.5 py-2 rounded-full border font-mono text-[11px] flex items-center gap-2 transition ${li === idx ? 'bg-terracotta text-white border-terracotta' : p.doneLessons.includes(`${level.id}:${li}`) ? 'border-sage/60 text-sage' : 'border-stone/25 text-stone/80'}`}>
            {p.doneLessons.includes(`${level.id}:${li}`) && <Check size={11} />}{li + 1}. {ls.title.length > 34 ? ls.title.slice(0, 34) + '…' : ls.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={key} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            {steps.map((s, si) => (
              <Reveal key={s.label} delay={si * 0.05} className={si === 0 || si === 5 ? 'md:col-span-2' : ''}>
                <div className={`h-full border border-line bg-charcoal/60 p-6 rounded-xl ${s.tone.includes('terracotta') ? 'border-l-2 border-l-terracotta' : ''}`}>
                  <p className={`font-mono text-[10px] tracking-[0.25em] uppercase flex items-center gap-2 ${s.tone.split(' ')[0]}`}>{s.icon}{s.label}</p>
                  <p className="text-stone/90 leading-relaxed mt-3">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button onClick={() => toggleLesson(key)} className={`px-6 py-3 font-mono text-[11px] tracking-widest uppercase flex items-center gap-2 transition ${done ? 'bg-sage text-white' : 'bg-terracotta text-white hover:bg-[#96543c]'}`}>
              {done ? <><Check size={14} /> Lesson Complete — Undo</> : <>Mark Lesson Complete</>}
            </button>
            <span className="text-sm text-muted">Complete all {level.lessons.length} lessons here, then pass the mastery check below.</span>
          </div>

          {/* mastery quiz */}
          <div className="sheet relative border border-line bg-charcoal/80 p-6 md:p-8 mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <Kicker>Step 7 · Mastery Check — Level {level.code}</Kicker>
                <h4 className="font-serif text-3xl mt-2 text-warmwhite">Prove it’s not memorisation.</h4>
              </div>
              {score !== null && <span className={`font-serif text-4xl ${score >= 66 ? 'text-sage' : 'text-terracotta'}`}>{score}%</span>}
            </div>
            <div className="space-y-7 mt-7">
              {level.quiz.map((q, qi) => (
                <div key={qi}>
                  <p className="font-medium text-warmwhite">{qi + 1}. {q.q}</p>
                  <div className="grid sm:grid-cols-2 gap-2 mt-3">
                    {q.options.map((o, oi) => {
                      const picked = quizSel[qi] === oi
                      const correct = submitted && oi === q.answer
                      const wrong = submitted && picked && oi !== q.answer
                      return <button key={oi} disabled={submitted} onClick={() => { const n = [...quizSel]; n[qi] = oi; setQuizSel(n) }} className={`text-left px-4 py-3 rounded-lg border text-sm transition ${correct ? 'border-sage bg-sage/15 text-warmwhite' : wrong ? 'border-terracotta bg-terracotta/15' : picked ? 'border-terracotta bg-terracotta/10' : 'border-stone/20 text-stone/80 hover:border-stone/50'}`}>{o}</button>
                    })}
                  </div>
                  {submitted && <p className="text-sm text-muted mt-2.5 leading-relaxed"><span className="text-terracotta font-mono text-[10px] tracking-widest">WHY — </span>{q.why}</p>}
                </div>
              ))}
            </div>
            {!submitted ? (
              <button disabled={quizSel.length < level.quiz.length} onClick={() => { const sc = Math.round((level.quiz.filter((q, qi) => quizSel[qi] === q.answer).length / level.quiz.length) * 100); setSubmitted(true); setQuiz(level.id, sc) }} className="mt-7 px-6 py-3 bg-terracotta text-white font-mono text-[11px] tracking-widest uppercase disabled:opacity-35 disabled:cursor-not-allowed hover:bg-[#96543c] transition">Submit Mastery Check ({quizSel.length}/{level.quiz.length})</button>
            ) : (
              <p className="mt-6 text-sm leading-relaxed border-t border-line pt-5">
                {score !== null && score >= 66 ? <>✓ <b className="text-sage">Level {level.code} understood.</b> <span className="text-muted">{level.outcome}</span></> : <>Almost. Re-read Steps 1–2 above, then <button className="text-terracotta underline" onClick={() => { setSubmitted(false); setQuizSel([]) }}>retry the check</button>. Understanding why beats guessing right.</>}
              </p>
            )}
          </div>

          <div className="flex flex-wrap justify-between gap-3 mt-8">
            <button disabled={idx === 0} onClick={() => { setIdx(idx - 1); setSubmitted(false); setQuizSel([]); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="px-5 py-2.5 border border-stone/30 font-mono text-[11px] tracking-widest uppercase disabled:opacity-30 flex items-center gap-2"><ArrowLeft size={13} /> Previous</button>
            {idx < level.lessons.length - 1 ? (
              <button onClick={() => { setIdx(idx + 1); setSubmitted(false); setQuizSel([]); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="px-5 py-2.5 bg-terracotta text-white font-mono text-[11px] tracking-widest uppercase flex items-center gap-2">Next Lesson <ArrowRight size={13} /></button>
            ) : nextLevel ? (
              <button onClick={() => go('learn', { level: nextLevel.id })} className="px-5 py-2.5 bg-terracotta text-white font-mono text-[11px] tracking-widest uppercase flex items-center gap-2">Continue → Level {nextLevel.code} {nextLevel.title} <ArrowRight size={13} /></button>
            ) : (
              <button onClick={() => go('atlas')} className="px-5 py-2.5 bg-terracotta text-white font-mono text-[11px] tracking-widest uppercase">Finish Curriculum — Visit the Atlas</button>
            )}
          </div>
          <div className="flex gap-2 mt-5 items-center text-xs text-muted"><Sun size={13} className="text-terracotta" /> Deepen it in the <button onClick={() => go('lab')} className="text-terracotta underline">Laboratory</button> — same ideas, your hands on them.</div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

function ElementsTab() {
  const [q, setQ] = useState(''); const [open, setOpen] = useState<string | null>(null)
  const { p, toggleBookmark } = useProgress()
  const list = ELEMENTS.filter(e => e.name.toLowerCase().includes(q.toLowerCase()) || e.purpose.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="mt-12">
      <SectionHead no="03" kicker="Architectural Elements" title="The alphabet of buildings." sub="Twenty-one components. Each with a job, a family of types, materials, the classic mistake, and a building where it shines. Search, then open one." />
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search elements — try “arch”, “window”, “foundation”…" aria-label="Search elements" className="mt-8 w-full md:max-w-md bg-charcoal border border-stone/25 rounded-full px-5 py-3 text-warmwhite placeholder:text-stone/40 focus:border-terracotta outline-none" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {list.map(e => (
          <div key={e.name} className={`border rounded-2xl bg-charcoal/70 overflow-hidden transition ${open === e.name ? 'border-terracotta/60' : 'border-line'}`}>
            <button onClick={() => setOpen(open === e.name ? null : e.name)} className="w-full text-left p-5" aria-expanded={open === e.name}>
              <span className="flex items-start justify-between gap-3"><h3 className="font-serif text-2xl text-warmwhite">{e.name}</h3><ChevronDown size={16} className={`text-terracotta shrink-0 mt-1.5 transition ${open === e.name ? 'rotate-180' : ''}`} /></span>
              <p className="text-sm text-terracotta font-corm italic text-lg">{e.short}</p>
            </button>
            <AnimatePresence>{open === e.name && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="px-5 pb-5 space-y-3 text-sm leading-relaxed text-stone/85">
                  <p><b className="text-warmwhite font-mono text-[10px] tracking-widest block">PURPOSE</b>{e.purpose}</p>
                  <p><b className="text-warmwhite font-mono text-[10px] tracking-widest block">TYPES</b>{e.types}</p>
                  <p><b className="text-warmwhite font-mono text-[10px] tracking-widest block">MATERIALS</b>{e.materials}</p>
                  <p className="border-l-2 border-terracotta pl-3 bg-terracotta/8 py-2 pr-2 rounded-r"><b className="text-terracotta font-mono text-[10px] tracking-widest block">CLASSIC MISTAKE</b>{e.mistake}</p>
                  <p><b className="text-warmwhite font-mono text-[10px] tracking-widest block">SEE IT</b>{e.example}</p>
                  <button onClick={() => toggleBookmark(e.name)} className={`flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase ${p.bookmarks.includes(e.name) ? 'text-sage' : 'text-stone/60 hover:text-terracotta'}`}><Bookmark size={12} fill={p.bookmarks.includes(e.name) ? 'currentColor' : 'none'} /> {p.bookmarks.includes(e.name) ? 'Bookmarked' : 'Bookmark element'}</button>
                </div>
              </motion.div>)}
            </AnimatePresence>
          </div>
        ))}
      </div>
      {!list.length && <p className="text-muted mt-8">No element matches “{q}”. Try a job — “span”, “carry”, “let light in”.</p>}
    </div>
  )
}

function HistoryTab() {
  const [track, setTrack] = useState<'world' | 'india'>('world')
  const data = track === 'world' ? WORLD_HISTORY : INDIA_HISTORY
  return (
    <div className="mt-12">
      <SectionHead no="09" kicker="Architectural History" title="5,000 years, one argument." sub="Each era answers the same questions — how to span, gather, worship, remember — with the technology and beliefs it had. India runs in parallel, not as a footnote." />
      <div className="flex gap-2 mt-8">
        {(['world', 'india'] as const).map(t => <button key={t} onClick={() => setTrack(t)} className={`px-5 py-2 rounded-full border font-mono text-[11px] tracking-widest uppercase ${track === t ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80'}`}>{t === 'world' ? '🌍 World' : '🇮🇳 India'}</button>)}
      </div>
      <div className="mt-10 relative pl-6 md:pl-10">
        <div className="absolute left-1 md:left-3 top-1 bottom-1 w-px bg-gradient-to-b from-terracotta via-bronze/50 to-transparent" aria-hidden />
        <div className="space-y-5">
          {data.map((per, i) => (
            <Reveal key={per.name} delay={Math.min(i * 0.03, 0.15)}>
              <div className="relative">
                <span className="absolute -left-6 md:-left-10 top-6 w-3 h-3 rotate-45 bg-terracotta border border-obsidian" aria-hidden />
                <div className="border border-line bg-charcoal/60 p-5 md:p-6 rounded-xl hover:border-terracotta/50 transition">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl text-warmwhite">{per.name}</h3>
                    <span className="font-mono text-[11px] tracking-widest text-terracotta">{per.era}</span>
                  </div>
                  <p className="text-stone/85 mt-2 leading-relaxed">{per.traits}</p>
                  <p className="text-sm text-muted mt-2"><span className="text-bronze font-mono text-[10px] tracking-widest">KEY STRUCTURES — </span>{per.structures}</p>
                  <p className="text-sm text-sage mt-1.5"><span className="font-mono text-[10px] tracking-widest">LASTING GIFT — </span>{per.legacy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}

function StylesTab({ go }: { go: Go }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div className="mt-12">
      <SectionHead no="10" kicker="Architectural Styles" title="Name it by its traits." sub="Traits first, label second, judgement third. Open any style: era, fingerprints, philosophy, the building to picture, and what to look for in the wild." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
        {STYLES.map(s => (
          <div key={s.name} className={`border rounded-2xl bg-charcoal/70 p-5 transition ${open === s.name ? 'border-terracotta/60' : 'border-line hover:border-stone/30'}`}>
            <button onClick={() => setOpen(open === s.name ? null : s.name)} className="w-full text-left" aria-expanded={open === s.name}>
              <span className="flex justify-between items-start"><h3 className="font-serif text-2xl text-warmwhite">{s.name}</h3><span className="font-mono text-[10px] text-terracotta tracking-widest mt-1.5">{s.era}</span></span>
              <span className="flex flex-wrap gap-1.5 mt-3">{s.traits.map(t => <Tag key={t}>{t}</Tag>)}</span>
            </button>
            <AnimatePresence>{open === s.name && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="pt-4 space-y-3 text-sm leading-relaxed text-stone/85">
                  <p><b className="font-mono text-[10px] tracking-widest text-warmwhite block">PHILOSOPHY</b>{s.philosophy}</p>
                  <p><b className="font-mono text-[10px] tracking-widest text-warmwhite block">PICTURE THIS</b>{s.example}</p>
                  <p className="text-terracotta"><b className="font-mono text-[10px] tracking-widest block">LOOK FOR</b>{s.look}</p>
                </div>
              </motion.div>)}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <button onClick={() => go('atlas')} className="mt-8 px-5 py-2.5 border border-terracotta/60 text-terracotta font-mono text-[11px] tracking-widest uppercase hover:bg-terracotta hover:text-white transition">Test it in the Atlas →</button>
    </div>
  )
}

function SoftwareTab({ go }: { go: Go }) {
  const groups = useMemo(() => Array.from(new Set(SOFTWARE.map(s => s.group))), [])
  return (
    <div className="mt-12">
      <SectionHead no="06·B" kicker="Architectural Software Laboratory" title="The architect’s instruments." sub="We won’t fake AutoCAD in your browser. Instead: what each tool does, why offices reach for it, and your first real exercise — in roughly the order a career asks for them." />
      <div className="space-y-10 mt-10">
        {groups.map(g => (
          <div key={g}>
            <h3 className="font-mono text-[11px] tracking-[0.3em] text-terracotta uppercase flex items-center gap-3"><span className="h-px w-10 bg-terracotta/60" />{g}</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
              {SOFTWARE.filter(s => s.group === g).map(s => (
                <div key={s.name} className="border border-line bg-charcoal/70 rounded-2xl p-5 hover:border-bronze/50 transition">
                  <div className="flex items-start justify-between gap-2"><h4 className="font-serif text-2xl text-warmwhite">{s.name}</h4><Tag>{s.level}</Tag></div>
                  <p className="text-sm text-stone/85 mt-2 leading-relaxed">{s.does}</p>
                  <p className="text-sm text-muted mt-1.5">{s.why}</p>
                  <p className="text-sm mt-3 border-t border-line pt-3"><span className="font-mono text-[10px] tracking-widest text-sage block">FIRST EXERCISE</span><span className="text-stone/90">{s.exercise}</span></p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 mt-10">
        <button onClick={() => go('lab', { tab: 'three' })} className="px-5 py-2.5 bg-terracotta text-white font-mono text-[11px] tracking-widest uppercase flex items-center gap-2"><FlaskConical size={13} /> Conceptual tools live in the Lab</button>
        <button onClick={() => go('studio')} className="px-5 py-2.5 border border-stone/30 text-stone font-mono text-[11px] tracking-widest uppercase hover:border-terracotta hover:text-terracotta transition">Apply via Studio projects</button>
      </div>
    </div>
  )
}
