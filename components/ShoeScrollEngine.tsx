'use client'

import { useEffect, useRef, useState } from 'react'
import { useScroll, motion, AnimatePresence } from 'framer-motion'
import { Shoe } from '@/data/shoes'

interface Props {
  shoe: Shoe
}

export default function ShoeScrollEngine({ shoe }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [images, setImages] = useState<HTMLImageElement[]>([])
  const [loadProgress, setLoadProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const imgs: HTMLImageElement[] = new Array(shoe.frameCount)
    let count = 0
    let active = true

    setImages([])
    setLoaded(false)
    setLoadProgress(0)

    for (let i = 1; i <= shoe.frameCount; i++) {
      const img = new Image()
      const idx = i - 1
      img.src = `/images/shoe_images/${shoe.folderPath}/${i}.jpg`
      img.onload = () => {
        if (!active) return
        imgs[idx] = img
        count++
        setLoadProgress(Math.round((count / shoe.frameCount) * 100))
        if (count === shoe.frameCount) {
          setImages([...imgs])
          setLoaded(true)
          drawFrame(imgs[0])
        }
      }
      img.onerror = () => {
        if (!active) return
        count++
        setLoadProgress(Math.round((count / shoe.frameCount) * 100))
        if (count === shoe.frameCount) {
          setImages([...imgs])
          setLoaded(true)
        }
      }
    }
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shoe])

  const drawFrame = (img: HTMLImageElement | undefined) => {
    if (!img || !canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, rect.width, rect.height)

    const imgRatio = img.width / img.height
    const canvasRatio = rect.width / rect.height
    let dw: number, dh: number, ox: number, oy: number

    if (imgRatio > canvasRatio) {
      dw = rect.width; dh = dw / imgRatio; ox = 0; oy = (rect.height - dh) / 2
    } else {
      dh = rect.height; dw = dh * imgRatio; ox = (rect.width - dw) / 2; oy = 0
    }

    ctx.drawImage(img, ox, oy, dw, dh)
  }

  useEffect(() => {
    if (images.length === 0) return
    const unsub = scrollYProgress.on('change', (v) => {
      const idx = Math.min(shoe.frameCount - 1, Math.max(0, Math.floor(v * shoe.frameCount)))
      requestAnimationFrame(() => drawFrame(images[idx]))
    })
    return () => unsub()
  }, [scrollYProgress, images])

  useEffect(() => {
    const onResize = () => {
      const idx = Math.min(shoe.frameCount - 1, Math.max(0, Math.floor(scrollYProgress.get() * shoe.frameCount)))
      if (images[idx]) drawFrame(images[idx])
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [scrollYProgress, images])

  return (
    <div ref={containerRef} className="h-[500vh] w-full relative">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Ambient glow */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vh] h-[60vh] rounded-full blur-[130px] opacity-20 -z-10 mix-blend-screen transition-colors duration-1000"
          style={{ backgroundColor: shoe.themeColor }}
        />

        {/* Loading overlay */}
        <AnimatePresence>
          {!loaded && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 flex flex-col items-center justify-center z-20 gap-5"
            >
              {/* Animated shoe silhouette */}
              <motion.div
                animate={{ y: [0, -12, 0], opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="w-48 h-24 shimmer rounded-2xl"
              />
              {/* Progress bar */}
              <div className="w-40 h-0.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${shoe.themeColor}, ${shoe.accentColor})` }}
                  initial={{ width: '0%' }}
                  animate={{ width: `${loadProgress}%` }}
                  transition={{ duration: 0.15 }}
                />
              </div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-gray-600 font-semibold">
                {loadProgress}%
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <canvas
          ref={canvasRef}
          className={`w-full h-full object-contain z-10 transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  )
}
