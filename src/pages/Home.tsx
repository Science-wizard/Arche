import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowDown, Eye, FlaskConical, Globe2, GraduationCap, Landmark, PencilRuler, Scale, Sun } from 'lucide-react'
import { IMG, LEVELS, LANDMARKS, MASTERY } from '../data/content'
import { Reveal, SectionHead, Kicker, ScaleBar, NorthArrow, Tag } from '../components/ui'
import { useProgress } from '../store'

export type Go = (view: any, opt?: any) => void

const TERMS = ['PROPORTION', 'LOAD PATH', 'ENTASIS', 'BRise-SOLEIL', 'POCHÉ', 'JAALI', 'PILOTIS', 'VAULT', 'CHAJJA', 'BÉTON BRUT', 'MODULE', 'THRESHOLD', 'CANTILEVER', 'ENTABLATURE', 'COFFER', 'HYPAR']

export default function Home({ go }: { go: Go }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const yTxt = useTransform(scrollYProgress, [0, 1], ['0%', '55%'])
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const { p } = useProgress()
  const totalLessons = LEVELS.reduce((a, l) => a + l.lessons.length, 0)

  return (
    <div>
      {/* ============ HERO ============ */}
      <section ref={ref} className="relative min-h-[100svh] flex flex-col overflow-hidden">
        <motion.div style={{ y: yImg }} className="absolute inset-0 scale-110">
          <img src={IMG.hero} alt="Monumental modern concrete architecture photographed from below against the sky" className="w-full h-full object-cover img-tone" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/35 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-obsidian/30" />
        <div className="absolute inset-0 grid-bg animate-drift opacity-70" aria-hidden />
        {/* drawing-sheet coordinates */}
        <div aria-hidden className="absolute inset-4 md:inset-6 border border-stone/15 pointer-events-none z-10">
          <span className="absolute top-[74px] left-4 bg-transparent font-mono text-[10px] tracking-[0.3em] text-stone/60 px-2 hidden md:block">A-101 · SHEET 01 · THE GRAND ENTRANCE</span>
          <span className="absolute top-3 right-4 font-mono text-[10px] text-stone/50">28.61°N 77.20°E</span>
          <span className="absolute bottom-3 left-4"><ScaleBar /></span>
          <span className="absolute bottom-3 right-4 hidden md:block"><NorthArrow /></span>
        </div>

        <motion.div style={{ y: yTxt, opacity }} className="relative z-20 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 md:px-12 pt-36 pb-28">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="font-mono text-[11px] md:text-xs tracking-[0.4em] text-terracotta uppercase">
            Arché — The Art &amp; Science of Architecture
          </motion.p>
          <h1 className="font-serif text-warmwhite leading-[0.95] mt-6 text-[13.5vw] sm:text-7xl md:text-8xl xl:text-[7.5rem]">
            <motion.span className="block" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>THE WORLD IS</motion.span>
            <motion.span className="block" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>BUILT. <em className="text-terracotta not-italic font-corm italic">Learn</em></motion.span>
            <motion.span className="block" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>HOW IT WORKS.</motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-7 max-w-xl text-stone/85 text-base md:text-lg leading-relaxed">
            Discover the art, science, engineering and philosophy behind the spaces that shape human civilisation — from your first shelter to bending beams and sun paths.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }} className="flex flex-wrap gap-4 mt-9">
            <button onClick={() => go('learn')} className="group px-7 py-3.5 bg-terracotta text-white font-mono text-xs tracking-[0.22em] uppercase hover:bg-[#96543c] transition flex items-center gap-3">
              Explore Architecture <ArrowRight size={15} className="group-hover:translate-x-1 transition" />
            </button>
            <button onClick={() => go('journey')} className="px-7 py-3.5 border border-stone/40 text-warmwhite font-mono text-xs tracking-[0.22em] uppercase hover:border-terracotta hover:text-terracotta transition backdrop-blur-sm">
              Begin Your Journey
            </button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15 }} className="flex flex-wrap gap-x-8 gap-y-2 mt-12 font-mono text-[10px] tracking-[0.2em] text-stone/60 uppercase">
            <span>12 Levels · 00–11</span><span>{totalLessons} Guided Lessons</span><span>7 Interactive Labs</span><span>15 Landmarks Dissected</span>
            <span className="text-sage">● Progress {p.doneLessons.length}/{totalLessons} lessons</span>
          </motion.div>
        </motion.div>
        <motion.button onClick={() => document.getElementById('pillars')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-stone/70 hover:text-terracotta transition flex flex-col items-center gap-1">
          <span className="font-mono text-[9px] tracking-[0.3em]">SCROLL</span>
          <motion.span animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}><ArrowDown size={16} /></motion.span>
        </motion.button>
      </section>

      {/* marquee of terms */}
      <div className="border-y border-line bg-charcoal/80 overflow-hidden py-3" aria-hidden>
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[0, 1].map(k => <span key={k} className="font-mono text-[11px] tracking-[0.35em] text-stone/45">{TERMS.map(t => <span key={t} className="mx-6">{t} <span className="text-terracotta mx-2">◆</span></span>)}</span>)}
        </div>
      </div>

      {/* ============ INTRO ============ */}
      <section id="pillars" className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <SectionHead no="01" kicker="The Grand Entrance" title={<>Every building tells a story.<br /><span className="font-corm italic text-terracotta">Every structure solves a problem.</span></>} sub="Architecture is not the construction of buildings. It is the shaping of the spaces in which civilisation lives, works and dreams. ARCHÉ teaches you to see what you previously could not — geometry, proportion, load, light, material and meaning, in a single glance." />
        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {[
            { n: '01', t: 'ART', img: IMG.curves, d: 'Aesthetics, proportions, emotion and cultural expression — why some spaces move you before you know why.', go: 'atlas' },
            { n: '02', t: 'SCIENCE', img: IMG.shadow, d: 'Physics, mathematics, geometry and environment — sun angles, ratios and scales governing every line.', go: 'lab' },
            { n: '03', t: 'ENGINEERING', img: IMG.steel, d: 'Structural systems, materials and construction — the invisible logic that lets beauty stand up to weather, time and gravity.', go: 'learn' },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.12}>
              <button onClick={() => go(c.go)} className="group text-left w-full relative overflow-hidden border border-line bg-charcoal">
                <div className="h-52 overflow-hidden"><img src={c.img} alt={`${c.t} in architecture`} loading="lazy" className="w-full h-full object-cover img-tone group-hover:scale-105 transition duration-700" /></div>
                <div className="p-6">
                  <span className="font-mono text-terracotta text-sm">{c.n} —</span>
                  <h3 className="font-serif text-3xl mt-1 text-warmwhite">{c.t}</h3>
                  <p className="text-muted text-sm leading-relaxed mt-2">{c.d}</p>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-terracotta mt-4">ENTER <ArrowRight size={12} className="group-hover:translate-x-1 transition" /></span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ BEFORE / AFTER ============ */}
      <section className="bg-charcoal border-y border-line">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-28 grid lg:grid-cols-2 gap-12">
          <Reveal>
            <Kicker>Before → After Arché</Kicker>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 leading-tight text-warmwhite">A column stops being<br /><em className="font-corm italic text-terracotta">“just a vertical thing.”</em></h2>
            <p className="text-muted mt-5 leading-relaxed max-w-lg">This is the whole promise of ARCHÉ — the same building, re-seen. A window becomes a daylight device. A staircase becomes choreography. A dome becomes compression you can walk under.</p>
            <div className="mt-8 space-y-3">
              {[['A building', 'An interconnected system of decisions'], ['A window', 'Light, air, view and heat — negotiated'], ['A staircase', 'A designed spatial experience'], ['A beautiful façade', 'Proportion, geometry, material, culture']].map(([a, b]) => (
                <div key={a} className="flex items-center gap-3 text-sm md:text-base"><span className="text-stone/60 line-through decoration-terracotta/60 decoration-2 min-w-[130px]">{a}</span><ArrowRight size={14} className="text-terracotta shrink-0" /><span className="text-warmwhite">{b}</span></div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="sheet relative border border-line bg-obsidian p-2">
              <img src={IMG.white} alt="White modernist architecture facade with strong geometric order" loading="lazy" className="w-full h-[420px] object-cover img-tone" />
              <div className="absolute inset-2 pointer-events-none">
                <span className="absolute top-6 left-6 font-mono text-[10px] bg-obsidian/80 text-terracotta px-2 py-1 tracking-widest">A · GRID RHYTHM</span>
                <span className="absolute top-1/3 right-6 font-mono text-[10px] bg-obsidian/80 text-terracotta px-2 py-1 tracking-widest">B · SOLID / VOID</span>
                <span className="absolute bottom-8 left-6 font-mono text-[10px] bg-obsidian/80 text-terracotta px-2 py-1 tracking-widest">C · SHADOW LINE</span>
              </div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-stone/50 px-3 py-3">FIG. 01 — YOUR EYE, AFTER LEVEL 04. LABELS THE ARCHITECT’S EYE WILL TEACH YOU TO PLACE YOURSELF.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ LEARNING UNIVERSE PREVIEW ============ */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead no="02" kicker="The Learning Universe" title={<>Twelve levels.<br />One continuous drawing.</>} sub="From mindset to atlas — each level unlocks the next. Lessons follow a seven-step method: intuition first, jargon last, a mastery check to prove it stuck." />
          <Reveal><button onClick={() => go('learn')} className="px-6 py-3 border border-terracotta/70 text-terracotta font-mono text-[11px] tracking-[0.22em] uppercase hover:bg-terracotta hover:text-white transition flex items-center gap-2"><GraduationCap size={14} /> Open Curriculum</button></Reveal>
        </div>
        <div className="mt-12 border-t border-line">
          {LEVELS.slice(0, 6).map((l, i) => (
            <Reveal key={l.id} delay={i * 0.04}>
              <button onClick={() => go('learn', { level: l.id })} className="group w-full flex items-center gap-5 md:gap-8 py-5 border-b border-line text-left hover:bg-charcoal/70 transition px-3 md:px-4">
                <span className="font-mono text-terracotta text-sm md:text-base w-10">{l.code}</span>
                <span className="flex-1 min-w-0">
                  <span className="font-serif text-xl md:text-3xl text-warmwhite group-hover:text-terracotta transition block truncate">{l.title}</span>
                  <span className="text-sm text-muted block truncate mt-0.5">{l.tagline}</span>
                </span>
                <Tag>{l.lessons.length} lessons</Tag>
                <span className="hidden md:inline font-mono text-[10px] text-stone/40 tracking-widest">{l.minutes} MIN</span>
                <ArrowRight size={18} className="text-stone/40 group-hover:text-terracotta group-hover:translate-x-1 transition shrink-0" />
              </button>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="font-mono text-[11px] tracking-[0.25em] text-stone/45 mt-5">+ LEVELS 06–11: MATERIALS · PLANNING · CLIMATE · HISTORY · STYLES · WORLD ATLAS</p></Reveal>
      </section>

      {/* ============ LABS TEASER ============ */}
      <section className="bg-charcoal border-y border-line grid-bg-fine">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-28">
          <SectionHead no="03" kicker="Interactive Laboratory" title={<>Touch the ideas.<br /><span className="font-corm italic text-terracotta">Bend the beam yourself.</span></>} sub="Not videos you watch — instruments you operate. Load a beam until it sags, drag the sun, paint a floor plan, orbit a building stripped to its frame." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {[
              { id: 'geometry', icon: <Scale size={20} />, t: 'Geometry Explorer', d: 'Stretch solids. Watch volume answer.' },
              { id: 'structure', icon: <PencilRuler size={20} />, t: 'Structural Explorer', d: 'Load it. See compression & tension.' },
              { id: 'sun', icon: <Sun size={20} />, t: 'Sunlight Simulator', d: 'Drag time. Measure shadows.' },
              { id: 'three', icon: <Globe2 size={20} />, t: '3D Building Explorer', d: 'Orbit a frame in real time.' },
            ].map((c, i) => (
              <Reveal key={c.id} delay={i * 0.08}>
                <button onClick={() => go('lab', { tab: c.id })} className="group w-full text-left border border-line bg-obsidian/70 p-6 h-full hover:border-terracotta/60 transition">
                  <span className="text-terracotta">{c.icon}</span>
                  <h3 className="font-serif text-2xl mt-4 text-warmwhite">{c.t}</h3>
                  <p className="text-sm text-muted mt-1.5">{c.d}</p>
                  <span className="font-mono text-[10px] tracking-[0.25em] text-terracotta mt-4 inline-flex items-center gap-2">OPEN LAB <ArrowRight size={12} className="group-hover:translate-x-1 transition" /></span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ATLAS PREVIEW ============ */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead no="04" kicker="World Architecture Atlas" title={<>Fifteen masterpieces,<br />dissected.</>} sub="Not souvenirs — breakdowns. Architect, system, geometry, materials and the one decision that makes each building itself." />
          <Reveal><button onClick={() => go('atlas')} className="px-6 py-3 border border-terracotta/70 text-terracotta font-mono text-[11px] tracking-[0.22em] uppercase hover:bg-terracotta hover:text-white transition flex items-center gap-2"><Landmark size={14} /> Enter Atlas</button></Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-5 mt-12">
          {[LANDMARKS[0], LANDMARKS[4], LANDMARKS[7]].map((lm, i) => (
            <Reveal key={lm.name} delay={i * 0.1}>
              <button onClick={() => go('atlas', { name: lm.name })} className="group text-left w-full border border-line bg-charcoal overflow-hidden">
                <div className="h-60 overflow-hidden relative">
                  <img src={lm.img} alt={lm.name} loading="lazy" className="w-full h-full object-cover img-tone group-hover:scale-105 transition duration-700" />
                  <span className="absolute top-3 left-3 font-mono text-[9px] tracking-[0.25em] bg-obsidian/80 text-terracotta px-2 py-1">{lm.motif}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-2xl text-warmwhite">{lm.name}</h3>
                  <p className="font-mono text-[10px] tracking-widest text-stone/50 mt-1 uppercase">{lm.place} · {lm.year}</p>
                  <p className="text-sm text-muted mt-2.5 leading-relaxed line-clamp-2">{lm.insight}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ EYE + MASTERY ============ */}
      <section className="relative border-y border-line overflow-hidden">
        <img src={IMG.spiral} alt="" aria-hidden loading="lazy" className="absolute inset-0 w-full h-full object-cover img-tone opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/40" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 grid lg:grid-cols-2 gap-14">
          <Reveal>
            <Kicker>The Architect’s Eye</Kicker>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 leading-tight text-warmwhite">Observe first.<br />Interpret second.<br /><span className="font-corm italic text-terracotta">Evaluate third.</span></h2>
            <p className="text-muted mt-5 leading-relaxed max-w-lg">A guided visual-analysis ritual on real buildings — dominant form, materials, structure, light, solid/void, movement, climate. Ten questions that permanently upgrade how you see a street.</p>
            <button onClick={() => go('studio', { tab: 'eye' })} className="mt-8 px-6 py-3 bg-terracotta text-white font-mono text-[11px] tracking-[0.22em] uppercase hover:bg-[#96543c] transition inline-flex items-center gap-2"><Eye size={14} /> Train Your Eye</button>
          </Reveal>
          <Reveal delay={0.15}>
            <Kicker>Mastery Ladder</Kicker>
            <div className="mt-5 space-y-2.5">
              {MASTERY.map(m => (
                <div key={m.level} className="flex items-baseline gap-4 border-b border-line pb-2.5">
                  <span className="font-mono text-terracotta text-sm w-8 shrink-0">L{m.level}</span>
                  <span className="font-serif text-xl text-warmwhite w-44 shrink-0">{m.name}</span>
                  <span className="text-sm text-muted">{m.can}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 mt-6 text-sage font-mono text-[11px] tracking-widest"><FlaskConical size={13} /> LABS + STUDIO PROJECTS EARN THE RIGHT HALF OF THE LADDER</div>
          </Reveal>
        </div>
      </section>

      {/* ============ CLOSING CTA ============ */}
      <section className="max-w-5xl mx-auto px-6 py-24 md:py-32 text-center">
        <Reveal>
          <p className="font-serif italic font-corm text-2xl md:text-4xl text-stone/90 leading-snug">“Do not merely teach people to recognise buildings.<br />Teach them to understand why buildings exist.”</p>
          <div className="flex items-center justify-center gap-4 mt-8"><span className="h-px w-16 bg-terracotta" /><span className="font-mono text-[10px] tracking-[0.35em] text-terracotta">ARCHÉ · EST. MMXXVI</span><span className="h-px w-16 bg-terracotta" /></div>
          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <button onClick={() => go('learn', { level: 'mindset' })} className="px-7 py-3.5 bg-terracotta text-white font-mono text-xs tracking-[0.22em] uppercase hover:bg-[#96543c] transition">Start Level 00 — Free</button>
            <button onClick={() => go('lab', { tab: 'structure' })} className="px-7 py-3.5 border border-stone/35 text-warmwhite font-mono text-xs tracking-[0.22em] uppercase hover:border-terracotta hover:text-terracotta transition">Jump to the Lab</button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
