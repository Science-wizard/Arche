import React from 'react'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] tracking-[0.32em] uppercase text-terracotta">{children}</p>
}

export function SectionHead({ no, kicker, title, sub, align = 'left' }: { no: string; kicker: string; title: React.ReactNode; sub?: string; align?: 'left' | 'center' }) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <div className={`flex items-center gap-4 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="font-mono text-4xl text-stone/15">{no}</span>
        <span className="h-px w-12 bg-terracotta/70" />
        <Kicker>{kicker}</Kicker>
      </div>
      <h2 className="font-serif text-4xl md:text-6xl leading-[1.04] mt-5 text-warmwhite">{title}</h2>
      {sub && <p className={`mt-4 text-muted text-base md:text-lg leading-relaxed max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>{sub}</p>}
    </Reveal>
  )
}

export function Tag({ children, tone = 'line' }: { children: React.ReactNode; tone?: 'line' | 'terra' | 'sage' }) {
  const cls = tone === 'terra' ? 'border-terracotta/60 text-terracotta bg-terracotta/10' : tone === 'sage' ? 'border-sage/50 text-sage bg-sage/10' : 'border-stone/20 text-stone/80 bg-stone/5'
  return <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] tracking-[0.18em] uppercase ${cls}`}>{children}</span>
}

export function ScaleBar({ label = '0 ——— 1 ——— 2 ——— 5 M' }: { label?: string }) {
  return (
    <div aria-hidden className="select-none">
      <div className="flex items-end gap-0">
        {[0, 1, 2, 3].map(i => <span key={i} className={`block h-2 border-b border-l border-stone/60 ${i % 2 ? 'bg-stone/60' : ''} w-10`} />)}
        <span className="block h-2 border-b border-r border-stone/60" />
      </div>
      <p className="font-mono text-[9px] tracking-[0.2em] text-stone/50 mt-1">{label}</p>
    </div>
  )
}

export function NorthArrow() {
  return (
    <div aria-hidden className="flex flex-col items-center gap-1 select-none">
      <svg width="26" height="38" viewBox="0 0 26 38"><path d="M13 2 L19 26 L13 21 L7 26 Z" fill="#B86F50" /><circle cx="13" cy="31" r="5" fill="none" stroke="rgba(233,228,218,.5)" strokeWidth="1" /></svg>
      <span className="font-mono text-[9px] tracking-widest text-stone/60">N</span>
    </div>
  )
}

export function CoordLabels({ s = 'A' }: { s?: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-3 top-2 flex justify-between font-mono text-[9px] text-stone/35 select-none">
      <span>{s}/1</span><span>{s}/2</span><span>{s}/3</span><span className="hidden sm:inline">GRID {s}</span>
    </div>
  )
}

export function ProgressRing({ pct, size = 74 }: { pct: number; size?: number }) {
  const r = (size - 10) / 2; const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label={`${Math.round(pct)} percent complete`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(233,228,218,.15)" strokeWidth="3" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#B86F50" strokeWidth="3" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (pct / 100) * c} />
    </svg>
  )
}

export function SliderRow({ label, value, min, max, step = 1, unit, onChange, hint }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void; hint?: string }) {
  const fill = ((value - min) / (max - min)) * 100
  return (
    <label className="block">
      <span className="flex justify-between items-baseline">
        <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-stone/70">{label}</span>
        <span className="font-serif text-xl text-warmwhite">{value}{unit ? <span className="text-sm text-muted"> {unit}</span> : null}</span>
      </span>
      <input type="range" className="w-full mt-2" style={{ ['--fill' as any]: `${fill}%` }} min={min} max={max} step={step} value={value} onChange={e => onChange(parseFloat(e.target.value))} aria-label={label} />
      {hint && <span className="block text-xs text-muted mt-1.5 leading-relaxed">{hint}</span>}
    </label>
  )
}

export function Bar({ label, value, color = '#B86F50' }: { label: string; value: number; color?: string }) {
  return (
    <div>
      <div className="flex justify-between font-mono text-[10px] tracking-widest uppercase text-stone/70"><span>{label}</span><span>{value}/100</span></div>
      <div className="h-1.5 bg-stone/10 mt-1.5 overflow-hidden rounded-full"><motion.div className="h-full rounded-full" style={{ background: color }} initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 0.9 }} /></div>
    </div>
  )
}
