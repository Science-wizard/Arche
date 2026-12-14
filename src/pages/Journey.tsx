import React, { useState } from 'react'
import { ArrowRight, Bookmark, Check, Flame, GraduationCap, Landmark, PencilRuler, RotateCcw } from 'lucide-react'
import { LEVELS, LANDMARKS, MASTERY, STUDIO } from '../data/content'
import { Reveal, SectionHead, Kicker, Tag, ProgressRing } from '../components/ui'
import { useProgress, streakOf } from '../store'
import type { Go } from './Home'

export default function Journey({ go }: { go: Go }) {
  const { p, setJournal, reset } = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const totalLessons = LEVELS.reduce((a, l) => a + l.lessons.length, 0)
  const pct = Math.round((p.doneLessons.length / totalLessons) * 100)
  const quizAvg = (() => { const vals = Object.values(p.quiz); return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0 })()
  const masteryIdx = Math.min(5, Math.floor((pct / 100) * 3 + (quizAvg >= 66 ? 1 : 0) + (p.studioDone.length >= 2 ? 1 : 0) + (Object.keys(p.eyeNotes).length >= 10 ? 1 : 0)))
  const nextLesson = (() => {
    for (const l of LEVELS) for (let i = 0; i < l.lessons.length; i++) if (!p.doneLessons.includes(`${l.id}:${i}`)) return { level: l, i }
    return null
  })()
  const streak = streakOf(p.visitDays)
  const saved = LANDMARKS.filter(x => p.savedLandmarks.includes(x.name))

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24">
      <SectionHead no="15" kicker="Personal Learning Journey" title={<>Your drawing,<br /><span className="font-corm italic text-terracotta">so far.</span></>} sub="Everything you complete, save, score and write is stored in this browser — no account, no cloud. Come back tomorrow; the streak and the next lesson will be waiting." />
      <div className="grid md:grid-cols-3 gap-5 mt-12">
        <Reveal><div className="border border-line bg-charcoal/70 rounded-2xl p-6 flex items-center gap-5 h-full">
          <div className="relative shrink-0"><ProgressRing pct={pct} size={92} /><span className="absolute inset-0 flex items-center justify-center font-serif text-2xl text-warmwhite">{pct}%</span></div>
          <div><p className="font-mono text-[10px] tracking-[0.25em] text-terracotta uppercase">Curriculum</p><p className="font-serif text-2xl mt-1 text-warmwhite">{p.doneLessons.length} / {totalLessons} lessons</p><p className="text-sm text-muted mt-1">Quiz average (best per level): {Object.keys(p.quiz).length ? `${quizAvg}%` : '— not taken yet'}</p></div>
        </div></Reveal>
        <Reveal delay={0.08}><div className="border border-line bg-charcoal/70 rounded-2xl p-6 h-full">
          <p className="font-mono text-[10px] tracking-[0.25em] text-terracotta uppercase flex items-center gap-2"><Flame size={12} /> Learning streak</p>
          <p className="font-serif text-4xl mt-2 text-warmwhite">{streak} <span className="text-lg text-muted">day{streak === 1 ? '' : 's'}</span></p>
          <p className="text-sm text-muted mt-1.5">{p.visitDays.length} visit day{p.visitDays.length === 1 ? '' : 's'} recorded · last 7: {Array.from({ length: 7 }).map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); const on = p.visitDays.includes(d.toISOString().slice(0, 10)); return <span key={i} className={`inline-block w-2.5 h-2.5 rounded-sm mx-0.5 ${on ? 'bg-terracotta' : 'bg-stone/20'}`} /> })}</p>
        </div></Reveal>
        <Reveal delay={0.16}><div className="border border-line bg-charcoal/70 rounded-2xl p-6 h-full">
          <p className="font-mono text-[10px] tracking-[0.25em] text-terracotta uppercase">Current mastery</p>
          <p className="font-serif text-3xl mt-2 text-warmwhite">L{MASTERY[masteryIdx].level} — {MASTERY[masteryIdx].name}</p>
          <p className="text-sm text-muted mt-1.5">{MASTERY[masteryIdx].can}</p>
          <div className="flex gap-1 mt-3">{MASTERY.map((m, i) => <span key={m.level} title={m.name} className={`h-1.5 flex-1 rounded ${i <= masteryIdx ? 'bg-terracotta' : 'bg-stone/15'}`} />)}</div>
        </div></Reveal>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mt-10">
        <div className="space-y-8">
          <Reveal><div className="border border-terracotta/50 bg-terracotta/8 rounded-2xl p-6">
            <Kicker>Recommended next step</Kicker>
            {nextLesson ? <>
              <h3 className="font-serif text-3xl mt-2 text-warmwhite">Level {nextLesson.level.code} · {nextLesson.level.lessons[nextLesson.i].title}</h3>
              <p className="text-muted mt-2 leading-relaxed">Lesson {nextLesson.i + 1} of {nextLesson.level.lessons.length} in {nextLesson.level.title}. About 6 minutes.</p>
              <button onClick={() => go('learn', { level: nextLesson.level.id })} className="mt-5 px-6 py-3 bg-terracotta text-white font-mono text-[11px] tracking-widest uppercase inline-flex items-center gap-2 hover:bg-[#96543c] transition">Continue Learning <ArrowRight size={14} /></button>
            </> : <>
              <h3 className="font-serif text-3xl mt-2 text-warmwhite">Curriculum complete 🏛</h3>
              <p className="text-muted mt-2">Now earn the top of the ladder in the Studio — projects and the Architect’s Eye turn knowledge into judgement.</p>
              <button onClick={() => go('studio')} className="mt-5 px-6 py-3 bg-terracotta text-white font-mono text-[11px] tracking-widest uppercase">Enter the Studio</button>
            </>}
          </div></Reveal>

          <Reveal><div>
            <Kicker>Level progress</Kicker>
            <div className="mt-4 space-y-2.5">
              {LEVELS.map(l => {
                const done = l.lessons.filter((_, li) => p.doneLessons.includes(`${l.id}:${li}`)).length
                const pctL = Math.round((done / l.lessons.length) * 100)
                return <button key={l.id} onClick={() => go('learn', { level: l.id })} className="w-full flex items-center gap-4 group text-left">
                  <span className="font-mono text-[11px] text-terracotta w-7 shrink-0">{l.code}</span>
                  <span className="flex-1 min-w-0"><span className="block text-sm text-stone/90 group-hover:text-warmwhite truncate">{l.title}</span><span className="block h-1 bg-stone/10 rounded mt-1 overflow-hidden"><span className="block h-full bg-terracotta" style={{ width: `${pctL}%` }} /></span></span>
                  <span className="font-mono text-[10px] text-stone/50 w-20 text-right shrink-0">{done}/{l.lessons.length}{p.quiz[l.id] !== undefined ? ` · QUIZ ${p.quiz[l.id]}%` : ''}</span>
                  {pctL === 100 && <Check size={13} className="text-sage shrink-0" />}
                </button>
              })}
            </div>
          </div></Reveal>

          <Reveal><div>
            <div className="flex items-center justify-between"><Kicker><span className="flex items-center gap-2"><PencilRuler size={12} /> Design Studio — {p.studioDone.length}/{STUDIO.length} projects</span></Kicker><button onClick={() => go('studio')} className="font-mono text-[10px] tracking-widest text-terracotta uppercase">Open Studio →</button></div>
            <div className="flex flex-wrap gap-2 mt-3">{STUDIO.map(s => <Tag key={s.code} tone={p.studioDone.includes(s.code) ? 'sage' : 'line'}>{s.code} {s.title}{p.studioDone.includes(s.code) ? ' ✓' : ''}</Tag>)}</div>
            {p.bookmarks.length > 0 && <><p className="font-mono text-[10px] tracking-[0.25em] text-terracotta uppercase mt-7 flex items-center gap-2"><Bookmark size={11} /> Bookmarked elements</p><div className="flex flex-wrap gap-2 mt-3">{p.bookmarks.map(b => <Tag key={b} tone="terra">{b}</Tag>)}</div></>}
          </div></Reveal>
        </div>

        <div className="space-y-8">
          <Reveal><div>
            <Kicker><span className="flex items-center gap-2"><Landmark size={12} /> Saved landmarks — {saved.length}</span></Kicker>
            {saved.length ? <div className="grid sm:grid-cols-2 gap-3 mt-4">{saved.map(x => (
              <button key={x.name} onClick={() => go('atlas', { name: x.name })} className="text-left border border-line bg-charcoal/70 rounded-xl overflow-hidden group hover:border-terracotta/60 transition">
                <img src={x.img} alt={x.name} loading="lazy" className="h-28 w-full object-cover img-tone group-hover:scale-[1.03] transition duration-500" />
                <span className="block p-3.5"><span className="font-serif text-lg text-warmwhite block leading-tight">{x.name}</span><span className="font-mono text-[9px] tracking-widest text-stone/50 uppercase">{x.place}</span></span>
              </button>))}</div>
              : <div className="border border-dashed border-stone/25 rounded-2xl p-6 mt-4 text-center"><GraduationCap className="mx-auto text-stone/40" size={26} /><p className="text-muted text-sm mt-3">No landmarks saved yet. Open the <button onClick={() => go('atlas')} className="text-terracotta underline">Atlas</button> and bookmark the ones you want to revisit.</p></div>}
          </div></Reveal>

          <Reveal><div className="border border-line bg-charcoal/70 rounded-2xl p-6">
            <Kicker>Architect’s notebook</Kicker>
            <p className="text-sm text-muted mt-2">Scratch observations, questions for buildings you pass, project ideas. Saved locally as you type.</p>
            <textarea value={p.journal} onChange={e => setJournal(e.target.value)} rows={7} placeholder="Today I noticed the shadow line on… / Why does this staircase turn twice? / Project idea: a shelter that…" className="mt-4 w-full bg-obsidian border border-stone/20 rounded-xl px-4 py-3 text-warmwhite placeholder:text-stone/35 focus:border-terracotta outline-none resize-y leading-relaxed" aria-label="Personal journal" />
            <p className="font-mono text-[10px] text-sage mt-2">{p.journal.trim() ? '✓ SAVED IN THIS BROWSER' : 'EMPTY — EVERY ARCHITECT KEEPS A SKETCHBOOK'}</p>
          </div></Reveal>

          <Reveal><div className="border border-line rounded-2xl p-6">
            <Kicker>Mastery ladder</Kicker>
            <div className="mt-4 space-y-2">{MASTERY.map((m, i) => (
              <div key={m.level} className={`flex items-baseline gap-3 ${i === masteryIdx ? 'text-warmwhite' : 'text-stone/60'}`}>
                <span className={`font-mono text-[11px] w-7 ${i <= masteryIdx ? 'text-terracotta' : ''}`}>L{m.level}</span>
                <span className="font-serif text-lg w-40 shrink-0">{m.name}</span>
                <span className="text-sm">{m.can}</span>
                {i === masteryIdx && <Tag tone="terra">YOU</Tag>}
              </div>))}</div>
          </div></Reveal>

          <Reveal><div className="flex items-center justify-between border border-stone/15 rounded-2xl px-5 py-4">
            <span className="text-sm text-muted">Start over? Progress lives only in this browser.</span>
            {confirmReset ? <span className="flex gap-2"><button onClick={() => { reset(); setConfirmReset(false) }} className="px-4 py-2 bg-terracotta text-white font-mono text-[10px] tracking-widest uppercase rounded">Yes, erase</button><button onClick={() => setConfirmReset(false)} className="px-4 py-2 border border-stone/30 font-mono text-[10px] tracking-widest uppercase rounded">Keep</button></span>
              : <button onClick={() => setConfirmReset(true)} className="px-4 py-2 border border-stone/30 text-stone/80 font-mono text-[10px] tracking-widest uppercase rounded flex items-center gap-1.5 hover:border-terracotta hover:text-terracotta"><RotateCcw size={11} /> Reset progress</button>}
          </div></Reveal>
        </div>
      </div>
    </div>
  )
}
