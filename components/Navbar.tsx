'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Menu, X } from 'lucide-react'

interface NavbarProps {
  cartCount?: number
  onCartOpen?: () => void
}

export default function Navbar({ cartCount = 0, onCartOpen }: NavbarProps) {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = ['Men', 'Women', 'Collections', 'About']

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-black/70 backdrop-blur-2xl border-b border-white/[0.06]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

          {/* ── Logo ── */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <circle cx="16" cy="16" r="14" stroke="url(#lg)" strokeWidth="1.5" opacity="0.5"/>
                <path d="M7 19C7 19 10 16 15 16C20 16 22 13.5 22 13.5C22 13.5 25 16 28 19C25.5 25 20 26.5 15 26.5C10 26.5 7 24 7 19Z"
                  fill="url(#lg)" opacity="0.9"/>
                <path d="M16 7L14 16M20 5L18 14" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="lg" x1="7" y1="13" x2="28" y2="27" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#8b5cf6"/><stop offset="1" stopColor="#ec4899"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <span className="font-black text-[1.1rem] tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-pink-400">
              AeroStep
            </span>
          </a>

          {/* ── Desktop links ── */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a key={l} href="#"
                className="text-[13px] font-medium text-white/50 hover:text-white transition-colors duration-200 tracking-wide relative group">
                {l}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-white group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </nav>

          {/* ── Actions ── */}
          <div className="flex items-center gap-2">
            <button onClick={onCartOpen} aria-label="Cart"
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/8 transition-colors duration-200">
              <ShoppingCart className="w-[18px] h-[18px] text-white/70" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span key={cartCount}
                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] rounded-full bg-violet-500 text-white text-[9px] font-black flex items-center justify-center px-1 shadow-lg shadow-violet-500/30">
                    {cartCount > 9 ? '9+' : cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a href="#" className="hidden md:flex items-center h-9 px-5 rounded-full bg-white text-black text-[13px] font-bold tracking-wide hover:bg-white/90 transition-colors duration-200 shadow-lg shadow-white/10">
              Shop Now
            </a>

            <button onClick={() => setMobileOpen(v => !v)} aria-label="Menu"
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/8 transition-colors">
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen
                  ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X className="w-5 h-5" /></motion.div>
                  : <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu className="w-5 h-5" /></motion.div>
                }
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[60px] inset-x-0 z-40 bg-black/90 backdrop-blur-2xl border-b border-white/[0.06] px-6 py-7 flex flex-col gap-5 md:hidden">
            {links.map((l, i) => (
              <motion.a key={l} href="#"
                initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setMobileOpen(false)}
                className="text-[18px] font-semibold text-white/80 hover:text-white transition-colors">
                {l}
              </motion.a>
            ))}
            <motion.a href="#" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.22 }}
              className="mt-3 flex items-center justify-center h-12 rounded-2xl bg-white text-black font-bold text-sm tracking-wide">
              Shop Now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
