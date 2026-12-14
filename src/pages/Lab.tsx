import React, { Suspense, lazy, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FlaskConical } from 'lucide-react'
import { SectionHead } from '../components/ui'
import { GeometryLab, StructureLab, SunLab, FacadeLab, FloorPlanLab, MaterialExplorer, LAB_ICONS } from '../components/Labs'
const ThreeViewer = lazy(() => import('../components/ThreeViewer'))
import type { Go } from './Home'

const TABS = [
  { id: 'geometry', name: 'Geometry Explorer', desc: 'Stretch solids, rotate plans, feel volume.', icon: LAB_ICONS.geo },
  { id: 'structure', name: 'Structural Explorer', desc: 'Beam vs truss — load, sag, tension.', icon: LAB_ICONS.struct },
  { id: 'sun', name: 'Sunlight Simulator', desc: 'Time, orientation, shade depth.', icon: LAB_ICONS.sun },
  { id: 'facade', name: 'Facade Designer', desc: 'Rhythm, symmetry, material — judged live.', icon: LAB_ICONS.facade },
  { id: 'plan', name: 'Floor Plan Designer', desc: 'Paint a 70 m² house. Mind circulation.', icon: LAB_ICONS.plan },
  { id: 'materials', name: 'Material Explorer', desc: 'Ten personalities, scored honestly.', icon: LAB_ICONS.mat },
  { id: 'three', name: '3D Building Explorer', desc: 'Orbit a frame; peel its skin.', icon: LAB_ICONS.three },
]

export default function Lab({ go, initialTab }: { go: Go; initialTab?: string }) {
  const [tab, setTab] = useState(initialTab || 'geometry')
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-40 pb-24">
      <SectionHead no="09" kicker="Interactive Architectural Laboratory" title={<>Theory you can<br /><span className="font-corm italic text-terracotta">push with your hands.</span></>} sub="Seven instruments. Each one is a lesson from the curriculum made operable — geometry, structure, sunlight, façade, plan, materials and a real-time 3D model. Simplified educational models, labelled as such." />
      <div className="flex gap-2 mt-10 overflow-x-auto pb-2" role="tablist" aria-label="Laboratory instruments">
        {TABS.map(t => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`shrink-0 px-4 py-2 rounded-full border font-mono text-[11px] tracking-wider uppercase flex items-center gap-2 transition ${tab === t.id ? 'bg-terracotta border-terracotta text-white' : 'border-stone/25 text-stone/80 hover:border-terracotta/60'}`}>{t.icon}{t.name}</button>
        ))}
      </div>
      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
            {tab === 'geometry' && <GeometryLab />}
            {tab === 'structure' && <StructureLab />}
            {tab === 'sun' && <SunLab />}
            {tab === 'facade' && <FacadeLab />}
            {tab === 'plan' && <FloorPlanLab />}
            {tab === 'materials' && (
              <div>
                <h3 className="font-serif text-3xl md:text-4xl text-warmwhite">Material Explorer</h3>
                <p className="text-muted leading-relaxed mt-3 max-w-2xl">A material board is an architect’s mood board with consequences. Pick a swatch — strength, durability, sustainability, affordability, advantages, warnings, typical uses and a building that proves it.</p>
                <div className="mt-8"><MaterialExplorer /></div>
              </div>
            )}
            {tab === 'three' && <Suspense fallback={<div className="border border-line bg-charcoal/70 rounded-2xl p-16 text-center font-mono text-xs tracking-[0.3em] text-stone/60">ERECTING MODEL — LOADING 3D…</div>}><ThreeViewer /></Suspense>}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-16 border border-terracotta/40 bg-terracotta/8 rounded-2xl p-6 flex flex-wrap items-center gap-4">
        <FlaskConical className="text-terracotta" size={22} />
        <p className="text-stone/90 flex-1 min-w-[260px] leading-relaxed">Finished experimenting? Turn a lab into a project — the Design Studio gives you briefs, constraints and a critic’s checklist.</p>
        <button onClick={() => go('studio')} className="px-5 py-2.5 bg-terracotta text-white font-mono text-[11px] tracking-widest uppercase hover:bg-[#96543c] transition">Enter Studio</button>
      </div>
    </div>
  )
}
