'use client'

import {
  useEffect, useRef, useState, useCallback,
} from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shoe } from '@/data/shoes'

interface Props { shoe: Shoe }

// Map Tailwind gradient class → hex colors
function gradientColors(gradient: string): [string, string] {
  const map: Record<string, string> = {
    'purple-500': '#a855f7', 'pink-500': '#ec4899',
    'red-500': '#ef4444',   'orange-500': '#f97316',
    'green-400': '#4ade80', 'cyan-500': '#06b6d4',
    'blue-500': '#3b82f6',  'indigo-600': '#4f46e5',
    'slate-300': '#cbd5e1', 'slate-500': '#64748b',
    'stone-600': '#57534e', 'stone-900': '#1c1917',
  }
  const f = gradient.match(/from-([a-z]+-\d+)/)?.[1] ?? ''
  const t = gradient.match(/to-([a-z]+-\d+)/)?.[1] ?? ''
  return [map[f] ?? '#fff', map[t] ?? '#fff']
}

export default function Interactive360Viewer({ shoe }: Props) {
  const canvasRef    = useRef<HTMLCanvasElement>(null)
  const wrapRef      = useRef<HTMLDivElement>(null)
  const trackRef     = useRef<HTMLDivElement>(null)
  const images       = useRef<HTMLImageElement[]>([])
  const frameIdxRef  = useRef(0)
  const isDraggingTrack = useRef(false)
  const lastPointerX = useRef(0)
  const accum        = useRef(0)   // accumulated scroll px

  const [loaded, setLoaded]           = useState(false)
  const [hovered, setHovered]         = useState(false)
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null)
  const [frameIdx, setFrameIdx]       = useState(0)   // for progress / hotspot UI
  const rafRef = useRef<number>()

  const [c1, c2] = gradientColors(shoe.gradient)

  // ── Load images ────────────────────────────────────────────────────────────
  useEffect(() => {
    const arr: HTMLImageElement[] = new Array(shoe.frameCount)
    let done = 0, active = true
    setLoaded(false)
    images.current = []
    frameIdxRef.current = 0
    accum.current = 0
    setFrameIdx(0)

    for (let i = 1; i <= shoe.frameCount; i++) {
      const img = new Image()
      const idx = i - 1
      img.src = `/images/shoe_images/${shoe.folderPath}/${i}.jpg`
      img.onload = img.onerror = () => {
        if (!active) return
        arr[idx] = img
        done++
        if (done === shoe.frameCount) {
          images.current = arr
          setLoaded(true)
          draw(0)
        }
      }
    }
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shoe])

  // ── Draw a single frame (no reflection) ───────────────────────────────────
  const draw = useCallback((idx: number) => {
    const img = images.current[idx]
    const canvas = canvasRef.current
    if (!img || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr  = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width  = rect.width  * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, rect.width, rect.height)

    // object-fit: contain  ── centred, slight top padding
    const ir = img.width / img.height
    const cr = rect.width / rect.height
    let dw: number, dh: number, ox: number, oy: number
    const scale = 0.82
    if (ir > cr) {
      dw = rect.width  * scale
      dh = dw / ir
    } else {
      dh = rect.height * scale
      dw = dh * ir
    }
    ox = (rect.width  - dw) / 2
    oy = (rect.height - dh) / 2

    // soft drop-shadow
    ctx.shadowColor   = 'rgba(0,0,0,0.45)'
    ctx.shadowBlur    = 36
    ctx.shadowOffsetY = 16
    ctx.drawImage(img, ox, oy, dw, dh)
    ctx.shadowColor = 'transparent'
  }, [])

  // ── RAF render loop (only redraws when idx changes) ───────────────────────
  const renderFrame = useCallback((idx: number) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      draw(idx)
      // update hotspot
      const h = shoe.hotspots.findIndex(
        h => idx >= h.frameRange[0] && idx <= h.frameRange[1]
      )
      setActiveHotspot(h === -1 ? null : h)
      setFrameIdx(idx)
    })
  }, [draw, shoe.hotspots])

  // ── Convert accumulated scroll px → frame index ───────────────────────────
  // Full 360 = frameCount frames; we map ~800px of total scroll to one full loop
  const PX_PER_LOOP = 800
  const scrollToFrame = useCallback((delta: number) => {
    accum.current = (accum.current + delta)
    // keep accum positive using modulo
    const total = PX_PER_LOOP
    accum.current = ((accum.current % total) + total) % total
    const idx = Math.floor((accum.current / total) * shoe.frameCount) % shoe.frameCount
    if (idx !== frameIdxRef.current) {
      frameIdxRef.current = idx
      renderFrame(idx)
    }
  }, [shoe.frameCount, renderFrame])

  // ── Idle auto-rotation ─────────────────────────────────────────────────────
  useEffect(() => {
    if (!loaded) return
    let stopped = false
    let last = performance.now()
    const tick = (now: number) => {
      if (stopped || hovered) { last = now; rafRef.current = requestAnimationFrame(tick); return }
      const dt = now - last
      last = now
      scrollToFrame(dt * 0.04)   // ~32 px/s auto-spin
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => { stopped = true; if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [loaded, hovered, scrollToFrame])

  // ── Wheel → rotate ─────────────────────────────────────────────────────────
  const onWheel = useCallback((e: WheelEvent) => {
    e.preventDefault()
    // prefer horizontal, fall back to vertical
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    scrollToFrame(delta * 0.8)
  }, [scrollToFrame])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [onWheel])

  // ── Pointer drag on canvas ─────────────────────────────────────────────────
  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    lastPointerX.current = e.clientX
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!(e.buttons & 1)) return
    const dx = e.clientX - lastPointerX.current
    lastPointerX.current = e.clientX
    scrollToFrame(-dx * 1.2)
  }

  // ── Track bar drag ─────────────────────────────────────────────────────────
  const onTrackPointerDown = (e: React.PointerEvent) => {
    isDraggingTrack.current = true
    lastPointerX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onTrackPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingTrack.current) return
    const dx = e.clientX - lastPointerX.current
    lastPointerX.current = e.clientX
    scrollToFrame(-dx * 2)
  }
  const onTrackPointerUp = () => { isDraggingTrack.current = false }

  // Track progress (0‒1)
  const progress = frameIdx / Math.max(1, shoe.frameCount - 1)

  return (
    <div className="w-full h-full flex flex-col gap-3">

      {/* ── Main viewer ───────────────────────────────────────────────── */}
      <div
        ref={wrapRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className={`relative flex-1 min-h-0 rounded-2xl overflow-hidden touch-none select-none ${hovered ? 'cursor-ew-resize' : 'cursor-grab'}`}
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 50% 55%, ${c1}28 0%, transparent 70%)`,
          }}
        />

        {/* Loading spinner */}
        <AnimatePresence>
          {!loaded && (
            <motion.div
              initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-20"
            >
              <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-white/70 animate-spin" />
              <p className="text-[10px] tracking-[0.3em] uppercase text-gray-600">Loading 360°</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className={`w-full h-full transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ width: '100%', height: '100%' }}
        />

        {/* Hotspot badge */}
        <AnimatePresence>
          {activeHotspot !== null && loaded && (
            <motion.div
              key={activeHotspot}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="absolute top-3 right-3 z-30 pointer-events-none"
            >
              <div className="px-3 py-2 rounded-xl backdrop-blur-xl border text-left max-w-[170px]"
                style={{ background: `${c1}18`, borderColor: `${c1}44` }}>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: c1 }} />
                  <p className="text-[11px] font-bold text-white">{shoe.hotspots[activeHotspot].label}</p>
                </div>
                <p className="text-[10px] text-gray-400 leading-snug">{shoe.hotspots[activeHotspot].desc}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll hint */}
        <AnimatePresence>
          {loaded && !hovered && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-xl border border-white/15 text-[10px] font-bold tracking-[0.18em] uppercase text-white whitespace-nowrap">
                <motion.span animate={{ x: [-4, 0, -4] }} transition={{ repeat: Infinity, duration: 1.5 }}>←</motion.span>
                Scroll or Drag to Rotate
                <motion.span animate={{ x: [4, 0, 4] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Horizontal scroll track ───────────────────────────────────── */}
      <div className="shrink-0 px-1 pb-1">
        {/* Label row */}
        <div className="flex items-center justify-between mb-2 px-0.5">
          <p className="text-[10px] text-gray-600 uppercase tracking-widest font-semibold">360° View</p>
          <p className="text-[10px] text-gray-600 font-mono">{Math.round(progress * 360)}°</p>
        </div>

        {/* Track */}
        <div
          ref={trackRef}
          onPointerDown={onTrackPointerDown}
          onPointerMove={onTrackPointerMove}
          onPointerUp={onTrackPointerUp}
          onPointerCancel={onTrackPointerUp}
          className="relative h-5 flex items-center cursor-ew-resize group select-none touch-none"
          title="Drag to rotate"
        >
          {/* Rail */}
          <div className="w-full h-[3px] rounded-full bg-white/10 relative overflow-visible">
            {/* Filled portion */}
            <div
              className="absolute left-0 top-0 h-full rounded-full transition-none"
              style={{ width: `${progress * 100}%`, background: `linear-gradient(90deg, ${c1}, ${c2})` }}
            />
          </div>

          {/* Thumb */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full shadow-lg border-2 border-white/30 group-hover:scale-125 transition-transform duration-150 cursor-ew-resize"
            style={{
              left: `calc(${progress * 100}% - 10px)`,
              background: `linear-gradient(135deg, ${c1}, ${c2})`,
              boxShadow: `0 0 10px ${c1}88`,
            }}
          />
        </div>

        {/* Tick marks */}
        <div className="flex justify-between mt-1.5 px-0.5">
          {['0°', '90°', '180°', '270°', '360°'].map(label => (
            <span key={label} className="text-[9px] text-gray-700 font-mono">{label}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
