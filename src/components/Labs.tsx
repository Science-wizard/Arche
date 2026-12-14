import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Sun, Ruler, Weight, Grid3X3, Layers, Eraser, Compass, RotateCw } from 'lucide-react'
import { SliderRow, Tag, Kicker } from './ui'
import { MATERIALS } from '../data/content'

function LabShell({ no, title, intro, children, readout }: { no: string; title: string; intro: string; children: React.ReactNode; readout?: React.ReactNode }) {
  return (
    <div className="grid lg:grid-cols-[1.25fr_1fr] gap-8">
      <div className="sheet relative border border-line bg-charcoal/70 p-5 md:p-7 grid-bg-fine overflow-hidden">
        <div className="flex items-center justify-between relative z-10">
          <span className="font-mono text-[10px] tracking-[0.3em] text-terracotta">LAB {no}</span>
          <span className="font-mono text-[10px] tracking-[0.2em] text-stone/40">SCALE — NTS · EDUCATIONAL MODEL</span>
        </div>
        <div className="relative z-10 mt-4">{children}</div>
        {readout && <div className="relative z-10 mt-5 border-t border-line pt-4">{readout}</div>}
      </div>
      <div>
        <Kicker>Interactive laboratory</Kicker>
        <h3 className="font-serif text-3xl md:text-4xl mt-3 text-warmwhite">{title}</h3>
        <p className="text-muted leading-relaxed mt-3">{intro}</p>
      </div>
    </div>
  )
}

/* ---------------- GEOMETRY ---------------- */
const SHAPES = ['Cuboid', 'Cylinder', 'Pyramid', 'Triangular prism', 'Sphere'] as const
export function GeometryLab() {
  const [shape, setShape] = useState<(typeof SHAPES)[number]>('Cuboid')
  const [w, setW] = useState(6); const [d, setD] = useState(4); const [h, setH] = useState(3); const [rot, setRot] = useState(0)
  const { vol, area } = useMemo(() => {
    if (shape === 'Cuboid') return { vol: w * d * h, area: w * d }
    if (shape === 'Cylinder') { const r = w / 2; return { vol: Math.PI * r * r * h, area: Math.PI * r * r } }
    if (shape === 'Pyramid') return { vol: (w * d * h) / 3, area: w * d }
    if (shape === 'Triangular prism') return { vol: 0.5 * w * h * d, area: w * d }
    const r = w / 2; return { vol: (4 / 3) * Math.PI * r ** 3, area: Math.PI * r * r }
  }, [shape, w, d, h])
  const rad = (rot * Math.PI) / 180
  const iso = (x: number, y: number, z: number) => {
    const cx = Math.cos(rad), sx = Math.sin(rad)
    const rx = x * cx - y * sx, ry = x * sx + y * cx
    return [320 + (rx - ry) * 13, 210 + (rx + ry) * 7 - z * 16]
  }
  const P = (x: number, y: number, z: number) => iso(x, y, z).join(',')
  const sx = 5.2, sy = 3.4, sz = h * 1.15
  return (
    <LabShell no="G-01" title="Geometry Explorer" intro="Architecture begins as geometry you can put a body inside. Change the solid, stretch its dimensions, rotate it — and watch footprint and volume answer. Volume is why a hall feels generous; footprint is why it fits the plot."
      readout={<div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs">
        <span className="text-stone/70">FOOTPRINT <b className="text-warmwhite">{area.toFixed(1)} m²</b></span>
        <span className="text-stone/70">VOLUME <b className="text-terracotta">{vol.toFixed(1)} m³</b></span>
        <span className="text-stone/70">≈ AIR FOR <b className="text-warmwhite">{Math.max(1, Math.round(vol / 12))} PEOPLE</b></span>
      </div>}>
      <div className="flex flex-wrap gap-2 mb-5">
        {SHAPES.map(s => <button key={s} onClick={() => setShape(s)} className={`px-3.5 py-1.5 rounded-full border font-mono text-[11px] tracking-wider transition ${shape === s ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80 hover:border-terracotta/60'}`}>{s.toUpperCase()}</button>)}
      </div>
      <svg viewBox="0 0 640 360" className="w-full" role="img" aria-label={`${shape} diagram`}>
        <ellipse cx="320" cy="300" rx="190" ry="26" fill="rgba(0,0,0,.35)" />
        {shape === 'Cuboid' && <g stroke="#E9E4DA" strokeWidth="1.6">
          <polygon points={[P(-sx, -sy, 0), P(sx, -sy, 0), P(sx, -sy, sz), P(-sx, -sy, sz)].join(' ')} fill="rgba(184,111,80,.28)" />
          <polygon points={[P(sx, -sy, 0), P(sx, sy, 0), P(sx, sy, sz), P(sx, -sy, sz)].join(' ')} fill="rgba(168,141,104,.35)" />
          <polygon points={[P(-sx, -sy, sz), P(sx, -sy, sz), P(sx, sy, sz), P(-sx, sy, sz)].join(' ')} fill="rgba(233,228,218,.22)" />
        </g>}
        {shape === 'Pyramid' && <g stroke="#E9E4DA" strokeWidth="1.6">
          <polygon points={[P(-sx, -sy, 0), P(sx, -sy, 0), P(0, 0, sz * 1.5)].join(' ')} fill="rgba(184,111,80,.3)" />
          <polygon points={[P(sx, -sy, 0), P(sx, sy, 0), P(0, 0, sz * 1.5)].join(' ')} fill="rgba(168,141,104,.4)" />
          <polygon points={[P(-sx, -sy, 0), P(sx, -sy, 0), P(sx, sy, 0), P(-sx, sy, 0)].join(' ')} fill="rgba(233,228,218,.18)" />
        </g>}
        {shape === 'Triangular prism' && <g stroke="#E9E4DA" strokeWidth="1.6">
          <polygon points={[P(-sx, -sy, 0), P(sx, -sy, 0), P(0, -sy, sz * 1.5)].join(' ')} fill="rgba(184,111,80,.32)" />
          <polygon points={[P(0, -sy, sz * 1.5), P(0, -sy, 0), P(0, sy, 0), P(0, sy, sz * 1.5)].join(' ')} fill="rgba(168,141,104,.28)" stroke="none" />
          <polygon points={[P(-sx, -sy, 0), P(sx, -sy, 0), P(sx, sy, 0), P(-sx, sy, 0)].join(' ')} fill="rgba(233,228,218,.16)" />
        </g>}
        {shape === 'Cylinder' && <g>
          <ellipse cx={iso(0, 0, 0)[0]} cy={iso(0, 0, sz)[1]} rx={sx * 15} ry={sx * 5.2} fill="rgba(233,228,218,.25)" stroke="#E9E4DA" strokeWidth="1.6" />
          <path d={`M ${iso(-sx, 0, 0)[0]} ${iso(-sx, 0, 0)[1]} L ${iso(-sx, 0, 0)[0]} ${iso(-sx, 0, sz)[1]} A ${sx * 15} ${sx * 5.2} 0 0 0 ${iso(sx, 0, 0)[0]} ${iso(sx, 0, sz)[1]} `} fill="rgba(184,111,80,.25)" stroke="#E9E4DA" strokeWidth="1.6" />
          <path d={`M ${iso(-sx, 0, sz)[1] ? iso(-sx, 0, 0)[0] : 0}`} stroke="none" />
        </g>}
        {shape === 'Sphere' && <g>
          <circle cx="320" cy={235 - sz} r={sx * 11} fill="rgba(137,150,129,.3)" stroke="#E9E4DA" strokeWidth="1.6" />
          <ellipse cx="320" cy={235 - sz} rx={sx * 11} ry={sx * 4} fill="none" stroke="rgba(233,228,218,.5)" strokeDasharray="5 4" />
          <line x1={320 - sx * 11} y1={235 - sz} x2={320 + sx * 11} y2={235 - sz} stroke="rgba(233,228,218,.5)" strokeDasharray="4 4" />
        </g>}
        <text x="320" y="340" textAnchor="middle" fill="#A5A49E" fontSize="11" fontFamily="IBM Plex Mono">{shape.toUpperCase()} — {w} × {d} × {h} M</text>
      </svg>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5 mt-4">
        <SliderRow label="Width" value={w} min={2} max={12} unit="m" onChange={setW} />
        <SliderRow label="Depth" value={d} min={2} max={10} unit="m" onChange={setD} />
        <SliderRow label="Height" value={h} min={1} max={9} unit="m" onChange={setH} hint="Height changes volume without touching the footprint — the cheapest space in architecture." />
        <SliderRow label="Rotate plan" value={rot} min={0} max={90} unit="°" onChange={setRot} hint="Plan rotation against plot & sun is an urban decision." />
      </div>
    </LabShell>
  )
}

/* ---------------- STRUCTURE ---------------- */
export function StructureLab() {
  const [load, setLoad] = useState(20); const [span, setSpan] = useState(6); const [mode, setMode] = useState<'beam' | 'truss'>('beam')
  const L = 6; const deflectionMM = Math.round((load * Math.pow(span, 3)) / 18) // educational scaling
  const moment = (load * span) / 4
  const sag = Math.min(64, deflectionMM / 14)
  const beamPath = useMemo(() => {
    let p = ''
    for (let i = 0; i <= 24; i++) { const t = i / 24; const x = 70 + t * 460; const y = 150 + sag * Math.sin(Math.PI * t); p += `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)} ` }
    return p
  }, [sag])
  return (
    <LabShell no="S-01" title="Structural Explorer" intro="Load a beam and it sags: top squeezes (compression), bottom stretches (tension). Now flip to a truss — triangles carry the same load as tension and compression in straight members, no bending. Simplified educational model, not engineering calculation."
      readout={<div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs">
        <span className="text-stone/70">MID-SPAN SAG <b className="text-warmwhite">≈{deflectionMM} mm</b></span>
        <span className="text-stone/70">BENDING MOMENT <b className="text-terracotta">≈{moment.toFixed(0)} kN·m</b></span>
        <span className="text-stone/50">SPAN/DEFLECTION LIMIT OFTEN ~SPAN/250</span>
      </div>}>
      <div className="flex gap-2 mb-4">
        {(['beam', 'truss'] as const).map(m => <button key={m} onClick={() => setMode(m)} className={`px-4 py-1.5 rounded-full border font-mono text-[11px] tracking-wider ${mode === m ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80'}`}>{m.toUpperCase()}</button>)}
      </div>
      <svg viewBox="0 0 600 330" className="w-full" role="img" aria-label="Beam bending diagram">
        <line x1="40" y1="300" x2="560" y2="300" stroke="rgba(233,228,218,.25)" strokeDasharray="4 5" />
        <polygon points="70,300 46,300 70,272" fill="none" stroke="#E9E4DA" strokeWidth="1.6" />
        <polygon points="530,300 554,300 530,272" fill="none" stroke="#E9E4DA" strokeWidth="1.6" />
        <text x="58" y="320" fill="#A5A49E" fontSize="11" fontFamily="IBM Plex Mono">PIN</text>
        <text x="512" y="320" fill="#A5A49E" fontSize="11" fontFamily="IBM Plex Mono">ROLLER</text>
        {Array.from({ length: Math.max(2, Math.round(load / 6)) }).map((_, i) => {
          const x = 120 + i * ((380) / Math.max(1, Math.round(load / 6) - 1 || 1))
          return <g key={i}><line x1={x} y1={58} x2={x} y2={118 + sag * Math.sin(Math.PI * ((x - 70) / 460))} stroke="#B86F50" strokeWidth="2" /><polygon points={`${x - 6},112 ${x + 6},112 ${x},124`} fill="#B86F50" transform={`translate(0,${sag * Math.sin(Math.PI * ((x - 70) / 460))})`} /></g>
        })}
        <text x="300" y="44" textAnchor="middle" fill="#E9E4DA" fontSize="12" fontFamily="IBM Plex Mono">↓ LOAD {load} kN · SPAN {span} M ↓</text>
        {mode === 'beam' ? <>
          <path d={beamPath} fill="none" stroke="#E9E4DA" strokeWidth="13" strokeLinecap="round" />
          <path d={beamPath} fill="none" stroke={sag > 34 ? '#B86F50' : '#A88D68'} strokeWidth="13" strokeDasharray="0" opacity="0.85" transform="translate(0,-1)" style={{ clipPath: 'inset(0 0 52% 0)' }} />
          <path d={beamPath} fill="none" stroke="#899681" strokeWidth="13" opacity="0.75" transform="translate(0,1)" style={{ clipPath: 'inset(48% 0 0 0)' }} />
          <text x="300" y="245" textAnchor="middle" fill="#B86F50" fontSize="12" fontFamily="IBM Plex Mono">TOP — COMPRESSION</text>
          <text x="300" y="265" textAnchor="middle" fill="#899681" fontSize="12" fontFamily="IBM Plex Mono">BOTTOM — TENSION</text>
        </> : <g strokeWidth="5">
          <line x1="70" y1="150" x2="530" y2="150" stroke="#5b8db8" />
          <line x1="70" y1="215" x2="530" y2="215" stroke="#B86F50" />
          {Array.from({ length: 6 }).map((_, i) => { const x0 = 70 + i * 76.66; const x1 = x0 + 76.66; return <g key={i}><line x1={x0} y1="215" x2={x1} y2="150" stroke={i % 2 ? '#5b8db8' : '#B86F50'} /><line x1={x0} y1="150" x2={x0} y2="215" stroke="#E9E4DA" strokeWidth="3" /></g> })}
          <line x1="530" y1="150" x2="530" y2="215" stroke="#E9E4DA" strokeWidth="3" />
          <text x="300" y="140" textAnchor="middle" fill="#5b8db8" fontSize="12" fontFamily="IBM Plex Mono">TOP CHORD — COMPRESSION</text>
          <text x="300" y="245" textAnchor="middle" fill="#B86F50" fontSize="12" fontFamily="IBM Plex Mono">BOTTOM CHORD — TENSION · DIAGONALS ALTERNATE</text>
        </g>}
        <text x="300" y="300" textAnchor="middle" fill="#A5A49E" fontSize="10" fontFamily="IBM Plex Mono">{span} M SPAN — {mode === 'beam' ? 'SAG GROWS WITH LOAD × SPAN³' : 'TRIANGLES LOCK THE SHAPE'}</text>
      </svg>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5 mt-3">
        <SliderRow label="Applied load" value={load} min={2} max={60} unit="kN" onChange={setLoad} hint="kN ≈ weight of ~100 kg. 20 kN ≈ a small car." />
        <SliderRow label="Span" value={span} min={3} max={12} unit="m" onChange={setSpan} hint="Double the span → roughly eight times the sag in a simple beam. Depth or trusses fight back." />
      </div>
      {sag > 34 && mode === 'beam' && <p className="mt-4 text-sm text-terracotta border border-terracotta/40 bg-terracotta/10 rounded-lg px-4 py-3">⚠ Excessive sag — floors would crack partitions and doors would jam. Real design limits deflection (often span/250) and adds depth. Try the truss.</p>}
    </LabShell>
  )
}

/* ---------------- SUNLIGHT ---------------- */
export function SunLab() {
  const [hour, setHour] = useState(10); const [orient, setOrient] = useState<'South' | 'West' | 'East' | 'North'>('South'); const [overhang, setOverhang] = useState(0.6)
  const alt = Math.max(4, 62 * Math.sin((Math.PI * (hour - 6)) / 13))
  const altRad = (alt * Math.PI) / 180
  const shadowLen = 6 / Math.tan(altRad)
  const az = ((hour - 12) * 15) // degrees from south
  const sunX = 300 + Math.sin((az * Math.PI) / 180) * 210
  const sunY = 235 - Math.sin(altRad) * 165
  const wallH = 190, opac = orient === 'West' && hour > 14 ? 0.95 : orient === 'South' ? 0.45 : 0.25
  const advice = hour < 10 ? 'Morning sun: pleasant, low glare from east. East glass warms breakfast rooms gently.' : hour < 14 ? 'Midday: sun high. A modest overhang shades fully — the easiest sun to design for (in N. hemisphere, south façade).' : orient === 'West' ? 'West afternoon sun is the hardest: low, hot, blinding. Needs vertical fins / deep veranda, not just a slab.' : 'Afternoon: sun dropping westward — long shadows appear. Check west-facing rooms for overheating.'
  return (
    <LabShell no="L-01" title="Sunlight Simulator" intro="The sun is a building material with a timetable. Drag time, rotate the building, deepen the chajja — and read shadow length and glare risk. Modelled for ~28°N (Delhi); the geometry of the lesson holds anywhere."
      readout={<div className="text-sm text-stone/85 leading-relaxed"><span className="font-mono text-[11px] tracking-widest text-terracotta">READING — </span>{advice}</div>}>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Compass size={15} className="text-terracotta" />
        {(['South', 'West', 'East', 'North'] as const).map(o => <button key={o} onClick={() => setOrient(o)} className={`px-3.5 py-1.5 rounded-full border font-mono text-[11px] ${orient === o ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80'}`}>{o} FACING</button>)}
        <span className="ml-auto font-mono text-xs text-stone/70">ALT {alt.toFixed(0)}° · SHADOW {shadowLen.toFixed(1)} M <span className="text-stone/40">(6 M TALL)</span></span>
      </div>
      <svg viewBox="0 0 600 330" className="w-full" role="img" aria-label="Sun and shadow diagram">
        <path d="M90,235 A210,165 0 0 1 510,235" fill="none" stroke="rgba(233,228,218,.3)" strokeDasharray="4 5" />
        <circle cx={sunX} cy={sunY} r="17" fill="#E9B45B" stroke="#B86F50" strokeWidth="2" />
        <text x={sunX} y={sunY - 26} textAnchor="middle" fill="#E9B45B" fontSize="11" fontFamily="IBM Plex Mono">{hour}:00</text>
        <line x1="60" y1="275" x2="560" y2="275" stroke="rgba(233,228,218,.35)" />
        <polygon points={`330,275 ${330 + Math.min(210, shadowLen * 14)},275 330,85`} fill="rgba(137,150,129,.35)" stroke="rgba(137,150,129,.7)" strokeDasharray="5 4" />
        <rect x="330" y="85" width="92" height="190" fill="#1c1e1c" stroke="#E9E4DA" strokeWidth="2" />
        <rect x="330" y={85 - overhang * 16} width={40 + overhang * 52} height="8" fill="#B86F50" />
        <text x="455" y="80" fill="#B86F50" fontSize="11" fontFamily="IBM Plex Mono">CHAJJA {overhang.toFixed(1)}M</text>
        <rect x="346" y="130" width="58" height="86" fill={`rgba(233,180,91,${opac})`} stroke="#E9E4DA" />
        <line x1="346" y1="130" x2="300" y2={130 + (12 - hour) * 2} stroke="#E9B45B" strokeWidth="2" opacity="0.7" />
        <text x="375" y="180" textAnchor="middle" fill="#101110" fontSize="10" fontFamily="IBM Plex Mono" fontWeight="bold">{orient.toUpperCase()}</text>
        <text x="300" y="312" textAnchor="middle" fill="#A5A49E" fontSize="10" fontFamily="IBM Plex Mono">SHADOW LENGTH = HEIGHT ÷ TAN(ALTITUDE)</text>
      </svg>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5 mt-2">
        <SliderRow label="Time of day" value={hour} min={6} max={19} unit=":00" onChange={setHour} hint="Drag to noon, then to 5 pm — watch the west problem appear." />
        <SliderRow label="Overhang depth" value={Math.round(overhang * 10) / 10} min={0} max={1.8} step={0.1} unit="m" onChange={setOverhang} hint="In hot climates 0.6–1.2 m chajjas transform west/south walls." />
      </div>
    </LabShell>
  )
}

/* ---------------- FACADE ---------------- */
export function FacadeLab() {
  const [floors, setFloors] = useState(4); const [bays, setBays] = useState(7); const [sym, setSym] = useState(true); const [style, setStyle] = useState<'punched' | 'ribbon' | 'grid' | 'void'>('punched'); const [mat, setMat] = useState(0)
  const mats = ['Stone', 'Brick', 'Glass', 'Terracotta', 'Concrete']
  const fills = ['#8a8378', '#8a4634', '#5f7f7a', '#96543c', '#74746e']
  const verdict = sym ? 'Symmetrical balance — calm, civic, predictable. Rhythm carries the eye.' : style === 'void' ? 'Dynamic asymmetry — emphasis fights hierarchy. Works if one element (entrance/bay) clearly wins.' : 'Asymmetry without hierarchy risks noise. Give the entrance a taller void or the corner a marker.'
  return (
    <LabShell no="F-01" title="Facade Designer" intro="A façade is a negotiation: rhythm of bays, hierarchy of openings, material temperature. Compose here, then read the verdict like a critic — balance, emphasis and unity are tunable, not tastes."
      readout={<p className="text-sm text-stone/85 leading-relaxed"><span className="font-mono text-[11px] tracking-widest text-terracotta">CRIT — </span>{verdict}</p>}>
      <svg viewBox="0 0 640 340" className="w-full" role="img" aria-label="Facade composition">
        <rect x="70" y="250" width="500" height="6" fill="#E9E4DA" opacity="0.35" />
        {Array.from({ length: floors }).map((_, f) => Array.from({ length: bays }).map((_, b) => {
          const entrance = f === 0 && sym ? b === Math.floor(bays / 2) : f === 0 && b === bays - 1
          const isVoid = style === 'void' && (sym ? Math.abs(b - Math.floor(bays / 2)) : b) % 3 === 0
          const x = 90 + b * (460 / bays); const y = 60 + f * (185 / floors)
          const wpx = style === 'ribbon' ? 460 / bays - 12 : 34; const hpx = style === 'ribbon' ? 26 : Math.min(52, 150 / floors)
          return <g key={`${f}-${b}`}>
            <rect x="70" y={52 + f * (185 / floors)} width="500" height="2" fill={fills[mat]} opacity="0.5" />
            {entrance ? <g><rect x={x + 4} y={y + 6} width={wpx} height={196 / floors + (floors - f) * 4} fill="#101110" stroke="#E9B45B" strokeWidth="1.5" /><rect x={x + 4} y={y + 6} width={wpx} height="6" fill="#E9B45B" /></g>
              : <rect x={x + 4} y={y + 8} width={wpx} height={isVoid ? hpx * 1.7 : hpx} fill={isVoid ? '#101110' : 'rgba(233,180,91,.85)'} stroke="rgba(233,228,218,.65)" strokeWidth="1" />}
          </g>
        }))}
        <rect x="70" y="52" width="500" height={185} fill="none" stroke={fills[mat]} strokeWidth="3" />
        <text x="320" y="292" textAnchor="middle" fill="#A5A49E" fontSize="11" fontFamily="IBM Plex Mono">{mats[mat].toUpperCase()} · {bays} BAYS × {floors} FLOORS · {sym ? 'SYMMETRY' : 'ASYMMETRY'}</text>
      </svg>
      <div className="flex flex-wrap gap-2 mb-5">
        {(['punched', 'ribbon', 'grid', 'void'] as const).map(s => <button key={s} onClick={() => setStyle(s)} className={`px-3.5 py-1.5 rounded-full border font-mono text-[11px] ${style === s ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80'}`}>{s.toUpperCase()}</button>)}
        <button onClick={() => setSym(!sym)} className={`px-3.5 py-1.5 rounded-full border font-mono text-[11px] ${sym ? 'bg-sage text-white border-sage' : 'border-stone/25 text-stone/80'}`}>SYMMETRY {sym ? 'ON' : 'OFF'}</button>
        <select value={mat} onChange={e => setMat(+e.target.value)} className="ml-auto bg-panel border border-stone/25 rounded-full px-3 py-1.5 font-mono text-[11px] text-stone" aria-label="Facade material">
          {mats.map((m, i) => <option key={m} value={i}>{m}</option>)}
        </select>
      </div>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
        <SliderRow label="Floors" value={floors} min={2} max={8} onChange={setFloors} />
        <SliderRow label="Bays (rhythm)" value={bays} min={3} max={11} onChange={setBays} hint="Bay width here follows structure: each bay ≈ one structural span." />
      </div>
    </LabShell>
  )
}

/* ---------------- FLOOR PLAN ---------------- */
const ROOM_TYPES = [
  { id: 'living', label: 'Living', color: '#B86F50' }, { id: 'bed', label: 'Bedroom', color: '#A88D68' },
  { id: 'bath', label: 'Bath', color: '#5b8db8' }, { id: 'kitchen', label: 'Kitchen', color: '#899681' },
  { id: 'hall', label: 'Hall / Circulation', color: '#E9E4DA' }, { id: 'store', label: 'Store / Study', color: '#6b6b64' },
] as const
export function FloorPlanLab() {
  const COLS = 10, ROWS = 7
  const [grid, setGrid] = useState<(string | null)[]>(Array(COLS * ROWS).fill(null))
  const [tool, setTool] = useState<string>('living'); const [painting, setPainting] = useState(false)
  const paint = (i: number) => { setGrid(g => { const n = [...g]; n[i] = tool === 'erase' ? null : tool; return n }) }
  const preset = () => {
    const g: (string | null)[] = Array(COLS * ROWS).fill(null)
    const rect = (x0: number, y0: number, x1: number, y1: number, t: string) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y * COLS + x] = t }
    rect(0, 0, 4, 3, 'living'); rect(5, 0, 9, 2, 'bed'); rect(5, 3, 7, 4, 'bath'); rect(8, 3, 9, 6, 'kitchen'); rect(0, 4, 4, 6, 'bed'); rect(5, 5, 7, 6, 'hall'); rect(8, 3, 9, 6, 'kitchen')
    // fix hall strip
    for (let y = 3; y <= 6; y++) g[y * COLS + 4] = 'hall'
    setGrid(g)
  }
  const counts = useMemo(() => {
    const m = new Map<string, number>(); grid.forEach(c => { if (c) m.set(c, (m.get(c) ?? 0) + 1) }); return m
  }, [grid])
  const filled = grid.filter(Boolean).length
  const circPct = filled ? Math.round(((counts.get('hall') ?? 0) / filled) * 100) : 0
  return (
    <LabShell no="P-01" title="Floor Plan Designer" intro="Paint rooms onto a 10 × 7 m plot (each square = 1 m²). The Hall strip is circulation — architects fight to keep it near 10–15% while keeping every room reachable without passing through a bedroom. Try the preset, then break it and fix it."
      readout={<div className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
        <span className="text-stone/70">PLANNED <b className="text-warmwhite">{filled} / 70 M²</b></span>
        <span className="text-stone/70">CIRCULATION <b className={circPct > 22 ? 'text-terracotta' : 'text-warmwhite'}>{circPct}%</b> <span className="text-stone/40">(TARGET 10–15%)</span></span>
        {filled === 70 && (circPct < 8 ? <span className="text-terracotta">⚠ ROOMS MAY BE UNREACHABLE — ADD A HALL</span> : circPct <= 22 ? <span className="text-sage">✓ BALANCED PLAN</span> : <span className="text-terracotta">⚠ TOO MUCH CORRIDOR — STEAL BACK AREA</span>)}
      </div>}>
      <div className="flex flex-wrap gap-2 mb-4">
        {ROOM_TYPES.map(r => <button key={r.id} onClick={() => setTool(r.id)} className={`px-3 py-1.5 rounded-full border font-mono text-[11px] flex items-center gap-2 ${tool === r.id ? 'border-warmwhite bg-stone/15 text-warmwhite' : 'border-stone/25 text-stone/75'}`}><span className="w-2.5 h-2.5 rounded-sm inline-block" style={{ background: r.color }} />{r.label.toUpperCase()}</button>)}
        <button onClick={() => setTool('erase')} className={`px-3 py-1.5 rounded-full border font-mono text-[11px] flex items-center gap-1.5 ${tool === 'erase' ? 'bg-terracotta text-white border-terracotta' : 'border-stone/25 text-stone/80'}`}><Eraser size={12} />ERASE</button>
        <button onClick={preset} className="px-3 py-1.5 rounded-full border border-sage/60 text-sage font-mono text-[11px]">LOAD PRESET HOUSE</button>
        <button onClick={() => setGrid(Array(COLS * ROWS).fill(null))} className="px-3 py-1.5 rounded-full border border-stone/25 text-stone/70 font-mono text-[11px]">CLEAR</button>
      </div>
      <div className="relative" onMouseLeave={() => setPainting(false)}>
        <div className="grid" style={{ gridTemplateColumns: `repeat(${COLS},1fr)` }} onMouseUp={() => setPainting(false)}>
          {grid.map((c, i) => {
            const col = ROOM_TYPES.find(r => r.id === c)
            return <button key={i} aria-label={`Cell ${i + 1}${c ? ` ${col?.label}` : ''}`} onMouseDown={() => { setPainting(true); paint(i) }} onMouseEnter={() => painting && paint(i)}
              className="aspect-[4/3] border border-stone/12 text-[8px] font-mono transition-colors hover:bg-stone/20"
              style={{ background: col ? col.color + 'cc' : 'rgba(233,228,218,0.03)', color: c === 'hall' ? '#101110' : '#F5F3ED' }}>{col ? col.label.slice(0, 4).toUpperCase() : ''}</button>
          })}
        </div>
        <div className="flex justify-between font-mono text-[10px] text-stone/50 mt-2"><span>10.00 M</span><span>ENTRY ↓ SOUTH</span><span>7.00 M · ↑ N</span></div>
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        {ROOM_TYPES.map(r => counts.get(r.id) ? <Tag key={r.id}>{r.label} · {counts.get(r.id)} m²</Tag> : null)}
        {!filled && <span className="text-xs text-muted">Empty plot. Paint a Living room first — every house starts with where life happens.</span>}
      </div>
    </LabShell>
  )
}

/* ---------------- MATERIALS ---------------- */
export function MaterialExplorer() {
  const [sel, setSel] = useState(1)
  const m = MATERIALS[sel]
  const bar = (label: string, v: number) => (
    <div key={label}><div className="flex justify-between font-mono text-[10px] tracking-widest text-stone/60"><span>{label}</span><span>{v}</span></div>
      <div className="h-1 bg-stone/12 mt-1 rounded"><motion.div className="h-full bg-terracotta rounded" animate={{ width: `${v}%` }} transition={{ duration: 0.5 }} /></div></div>
  )
  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {MATERIALS.map((x, i) => (
          <button key={x.name} onClick={() => setSel(i)} className={`text-left rounded-xl p-4 h-28 flex flex-col justify-end border transition ${sel === i ? 'border-terracotta ring-1 ring-terracotta' : 'border-line hover:border-stone/40'}`} style={{ background: x.swatch, color: x.text }}>
            <span className="font-serif text-lg leading-none drop-shadow">{x.name}</span>
            <span className="font-mono text-[9px] tracking-[0.2em] uppercase opacity-80 mt-1">{x.tag}</span>
          </button>
        ))}
      </div>
      <motion.div key={m.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-[1fr_1fr] gap-8 mt-8 border border-line bg-charcoal/60 p-6 md:p-8 rounded-2xl">
        <div>
          <p className="font-mono text-[11px] tracking-[0.25em] text-terracotta uppercase">{m.tag}</p>
          <h3 className="font-serif text-4xl mt-2 text-warmwhite">{m.name}</h3>
          <div className="space-y-3.5 mt-6">{bar('Strength', m.strength)}{bar('Durability', m.durability)}{bar('Sustainability', m.sustainability)}{bar('Affordability', m.cost)}</div>
          <p className="text-sm text-muted mt-5"><span className="text-stone font-medium">Seen in:</span> {m.example}</p>
        </div>
        <div className="space-y-4 text-[15px] leading-relaxed">
          <p><span className="font-mono text-[10px] tracking-widest text-sage block mb-1">ADVANTAGES</span>{m.pros}</p>
          <p><span className="font-mono text-[10px] tracking-widest text-terracotta block mb-1">WATCH OUT</span>{m.cons}</p>
          <p><span className="font-mono text-[10px] tracking-widest text-bronze block mb-1">TYPICAL USES</span>{m.use}</p>
        </div>
      </motion.div>
    </div>
  )
}

export function LabIndex({ items, active, onPick }: { items: { id: string; name: string; desc: string; icon: React.ReactNode }[]; active: string; onPick: (id: string) => void }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(it => (
        <button key={it.id} onClick={() => onPick(it.id)} className={`text-left border rounded-2xl p-5 transition group ${active === it.id ? 'border-terracotta bg-terracotta/10' : 'border-line bg-charcoal/60 hover:border-stone/35'}`}>
          <span className="text-terracotta">{it.icon}</span>
          <h4 className="font-serif text-2xl mt-3 text-warmwhite group-hover:text-terracotta transition">{it.name}</h4>
          <p className="text-sm text-muted mt-1.5 leading-relaxed">{it.desc}</p>
        </button>
      ))}
    </div>
  )
}
export const LAB_ICONS = { geo: <Ruler size={20} />, struct: <Weight size={20} />, sun: <Sun size={20} />, facade: <Grid3X3 size={20} />, plan: <Layers size={20} />, mat: <Layers size={20} />, three: <RotateCw size={20} /> }
