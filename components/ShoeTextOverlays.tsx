'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { Shoe } from '@/data/shoes'

interface Props { shoe: Shoe }

function Section({
  title, subtitle, progress, range, align = 'left',
}: {
  title: string; subtitle: string
  progress: MotionValue<number>; range: number[]
  align?: 'left' | 'right'
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0])
  const y       = useTransform(progress, range, [40, 0, 0, -40])
  const blur    = useTransform(progress, range, [6, 0, 0, 6])

  return (
    <motion.div
      className={`absolute top-1/2 -translate-y-1/2 z-20 pointer-events-none max-w-xs sm:max-w-sm md:max-w-lg px-6 sm:px-0
        ${align === 'right' ? 'right-6 sm:right-10 md:right-20 text-right' : 'left-6 sm:left-10 md:left-20'}`}
      style={{ opacity, y, filter: blur.get() > 0 ? `blur(${blur}px)` : undefined }}
    >
      {/* Accent line */}
      <motion.div
        className={`h-px w-10 mb-4 bg-white/40 ${align === 'right' ? 'ml-auto' : ''}`}
        style={{ scaleX: useTransform(progress, range, [0, 1, 1, 0]) }}
      />
      <h2 className="font-black text-4xl sm:text-5xl md:text-[4.5rem] leading-[0.95] tracking-tight text-white drop-shadow-2xl">
        {title}
      </h2>
      <p className="mt-3 text-sm sm:text-base md:text-lg text-white/55 font-light tracking-wide drop-shadow-md">
        {subtitle}
      </p>
    </motion.div>
  )
}

export default function ShoeTextOverlays({ shoe }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  return (
    <div ref={ref} className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none">
      <div className="sticky top-0 h-screen w-full">
        <Section title={shoe.section1.title} subtitle={shoe.section1.subtitle} progress={scrollYProgress} range={[0, 0.1, 0.2, 0.25]} align="left" />
        <Section title={shoe.section2.title} subtitle={shoe.section2.subtitle} progress={scrollYProgress} range={[0.25, 0.35, 0.45, 0.5]} align="right" />
        <Section title={shoe.section3.title} subtitle={shoe.section3.subtitle} progress={scrollYProgress} range={[0.5, 0.6, 0.7, 0.75]} align="left" />
        <Section title={shoe.section4.title} subtitle={shoe.section4.subtitle} progress={scrollYProgress} range={[0.75, 0.85, 0.95, 1]} align="right" />
      </div>
    </div>
  )
}
