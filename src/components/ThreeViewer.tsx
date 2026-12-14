import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { SliderRow } from './ui'
import { RotateCw, Box } from 'lucide-react'

export default function ThreeViewer() {
  const mountRef = useRef<HTMLDivElement>(null)
  const [floors, setFloors] = useState(6)
  const [xray, setXray] = useState(false)
  const [auto, setAuto] = useState(true)
  const stateRef = useRef({ floors, xray, auto })
  stateRef.current = { floors, xray, auto }

  useEffect(() => {
    const el = mountRef.current; if (!el) return
    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x101110, 30, 90)
    const camera = new THREE.PerspectiveCamera(45, el.clientWidth / Math.max(1, el.clientHeight), 0.1, 300)
    camera.position.set(16, 13, 18)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(el.clientWidth, Math.max(1, el.clientHeight))
    renderer.shadowMap.enabled = true
    el.appendChild(renderer.domElement)

    scene.add(new THREE.AmbientLight(0xe9e4da, 0.55))
    const sun = new THREE.DirectionalLight(0xffe0b0, 1.6)
    sun.position.set(18, 26, 10); sun.castShadow = true; scene.add(sun)
    const fill = new THREE.DirectionalLight(0x9db8d8, 0.4); fill.position.set(-12, 8, -14); scene.add(fill)

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: 0x1c1e1c, roughness: 1 }))
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground)
    const grid = new THREE.GridHelper(60, 60, 0x343632, 0x252725); grid.position.y = 0.02; scene.add(grid)
    const north = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.6, 4), new THREE.MeshBasicMaterial({ color: 0xB86F50 }))
    north.position.set(9, 0.8, -9); scene.add(north)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true; controls.dampingFactor = 0.07; controls.maxPolarAngle = Math.PI / 2.05; controls.target.set(0, 4, 0)

    let building: THREE.Group | null = null
    const build = (f: number, xr: boolean) => {
      if (building) { scene.remove(building); building.traverse(o => { const m = o as THREE.Mesh; m.geometry?.dispose?.(); (m.material as any)?.dispose?.() }) }
      building = new THREE.Group()
      const W = 10, D = 7, FH = 1.15
      const bodyMat = new THREE.MeshStandardMaterial({ color: xr ? 0xA88D68 : 0xE9E4DA, roughness: 0.85, metalness: 0.05, transparent: xr, opacity: xr ? 0.18 : 1 })
      const glassMat = new THREE.MeshStandardMaterial({ color: 0x7fa8a0, roughness: 0.15, metalness: 0.4, transparent: true, opacity: xr ? 0.12 : 0.75 })
      const terraMat = new THREE.MeshStandardMaterial({ color: 0xB86F50, roughness: 0.9 })
      const core = new THREE.Mesh(new THREE.BoxGeometry(2, f * FH, 2), terraMat); core.position.set(-2.5, (f * FH) / 2, 0); core.castShadow = true; building.add(core)
      for (let i = 0; i < f; i++) {
        const y = i * FH + FH / 2
        const slab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.14, D), terraMat); slab.position.set(0.8, i * FH + 0.07, 0); slab.castShadow = true; building.add(slab)
        const body = new THREE.Mesh(new THREE.BoxGeometry(W - 0.5, FH - 0.22, D - 0.5), i % 2 ? glassMat : bodyMat)
        body.position.set(0.8, y, 0); body.castShadow = true; body.receiveShadow = true; building.add(body)
        const edge = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W - 0.5, FH - 0.22, D - 0.5)), new THREE.LineBasicMaterial({ color: 0xA88D68 }))
        edge.position.copy(body.position); building.add(edge)
        for (const [cx, cz] of [[-4.2, -3], [5.8, -3], [-4.2, 3], [5.8, 3], [0.8, -3], [0.8, 3]] as const) {
          const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, FH, 0.32), terraMat); col.position.set(cx, y, cz); building.add(col)
        }
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(W + 0.6, 0.3, D + 0.6), terraMat); roof.position.set(0.8, f * FH + 0.15, 0); roof.castShadow = true; building.add(roof)
      const stairTower = new THREE.Mesh(new THREE.BoxGeometry(1.6, f * FH + 1.6, 1.6), bodyMat); stairTower.position.set(6.6, (f * FH + 1.6) / 2, 2.6); stairTower.castShadow = true; building.add(stairTower)
      scene.add(building)
    }
    build(stateRef.current.floors, stateRef.current.xray)

    let raf = 0
    let lastFloors = stateRef.current.floors, lastXray = stateRef.current.xray
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const s = stateRef.current
      if (s.floors !== lastFloors || s.xray !== lastXray) { lastFloors = s.floors; lastXray = s.xray; build(s.floors, s.xray) }
      controls.autoRotate = s.auto; controls.autoRotateSpeed = 0.9
      controls.update(); renderer.render(scene, camera)
    }
    tick()
    const ro = new ResizeObserver(() => { const w = el.clientWidth, h = Math.max(1, el.clientHeight); camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h) })
    ro.observe(el)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); renderer.dispose(); el.removeChild(renderer.domElement) }
  }, [])

  return (
    <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8">
      <div className="sheet relative border border-line bg-[#141614] overflow-hidden">
        <div ref={mountRef} className="w-full h-[380px] md:h-[460px] cursor-grab active:cursor-grabbing" role="img" aria-label="Interactive 3D building explorer. Drag to orbit, scroll to zoom." />
        <div className="absolute top-3 left-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-stone/70"><Box size={12} className="text-terracotta" /> 3D MASSING MODEL — DRAG TO ORBIT · SCROLL TO ZOOM</div>
        <div className="absolute bottom-3 right-3 font-mono text-[9px] text-stone/40">CONE = NORTH · TERRA = STRUCTURE</div>
      </div>
      <div>
        <p className="font-mono text-[11px] tracking-[0.3em] text-terracotta uppercase">Interactive laboratory</p>
        <h3 className="font-serif text-3xl md:text-4xl mt-3 text-warmwhite">3D Building Explorer</h3>
        <p className="text-muted leading-relaxed mt-3">A simplified massing model built in real time. Raise floors, peel the skin with X-ray to expose the terracotta frame and core inside — the same slab → column → core logic you met in Level 03/05, now in orbitable space.</p>
        <div className="space-y-5 mt-7">
          <SliderRow label="Floors" value={floors} min={2} max={14} unit="storeys" onChange={setFloors} hint={`${floors * 3.1} m approx. to roof. Watch the core become the tower's spine.`} />
        </div>
        <div className="flex flex-wrap gap-2 mt-6">
          <button onClick={() => setXray(!xray)} className={`px-4 py-2 rounded-full border font-mono text-[11px] tracking-wider ${xray ? 'bg-terracotta text-white border-terracotta' : 'border-stone/30 text-stone/85'}`}>X-RAY SKIN {xray ? 'ON' : 'OFF'}</button>
          <button onClick={() => setAuto(!auto)} className={`px-4 py-2 rounded-full border font-mono text-[11px] tracking-wider flex items-center gap-1.5 ${auto ? 'bg-sage text-white border-sage' : 'border-stone/30 text-stone/85'}`}><RotateCw size={12} /> AUTO-ORBIT {auto ? 'ON' : 'OFF'}</button>
        </div>
        <p className="font-mono text-[10px] text-stone/45 mt-6 leading-relaxed">EDUCATIONAL MASSING MODEL — NOT FOR CONSTRUCTION. REAL STRUCTURAL DESIGN REQUIRES LICENSED ENGINEERING.</p>
      </div>
    </div>
  )
}
