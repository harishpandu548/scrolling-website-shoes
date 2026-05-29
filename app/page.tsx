'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { shoes } from '@/data/shoes'
import Navbar from '@/components/Navbar'
import ShoeScrollEngine from '@/components/ShoeScrollEngine'
import ShoeTextOverlays from '@/components/ShoeTextOverlays'
import Footer from '@/components/Footer'
import {
  ArrowLeft, ArrowRight, ShoppingCart, Zap,
  Heart, Check, X, Truck, RotateCcw,
  Minus, Plus, Trash2, Star, ChevronRight, Info,
} from 'lucide-react'

// ─── Types ─────────────────────────────────────────────────────────────────

interface CartItem {
  shoeId: string; name: string; subName: string
  size: number; qty: number; price: number; gradient: string
}

const ALL_SIZES  = [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 11.5, 12, 13]
const UNAVAIL: Record<string, number[]> = {
  nike: [6, 6.5, 13], airforce: [6.5, 11.5, 13], puma: [6, 13], converse: [],
}

// ─── Toast ─────────────────────────────────────────────────────────────────

function Toast({ msg, ok, visible, onClose }: { msg: string; ok: boolean; visible: boolean; onClose: () => void }) {
  useEffect(() => { if (!visible) return; const t = setTimeout(onClose, 3000); return () => clearTimeout(t) }, [visible, onClose])
  return (
    <AnimatePresence>
      {visible && (
        <motion.div initial={{ y: 80, opacity: 0, scale: 0.9 }} animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 60, opacity: 0, scale: 0.95 }} transition={{ type: 'spring', stiffness: 340, damping: 30 }}
          className={`fixed bottom-24 left-1/2 -translate-x-1/2 z-[300] flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl min-w-max ${ok ? 'bg-white text-black' : 'bg-zinc-900 border border-white/10 text-white'}`}>
          <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${ok ? 'bg-emerald-500' : 'bg-white/15'}`}>
            {ok ? <Check className="w-3 h-3 text-white" /> : <Info className="w-3 h-3" />}
          </span>
          <span className="text-sm font-semibold">{msg}</span>
          <button onClick={onClose}><X className="w-4 h-4 opacity-40 hover:opacity-80 transition-opacity" /></button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Cart Drawer ────────────────────────────────────────────────────────────

function CartDrawer({ open, onClose, items, onRemove, onQty }: {
  open: boolean; onClose: () => void; items: CartItem[]
  onRemove: (id: string, size: number) => void
  onQty: (id: string, size: number, q: number) => void
}) {
  const total = items.reduce((s, i) => s + i.price * i.qty, 0)
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]" onClick={onClose} />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 34 }}
            className="fixed top-0 right-0 h-full w-full max-w-[390px] bg-[#0c0c0e] border-l border-white/[0.06] z-[110] flex flex-col">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.06]">
              <div className="flex items-center gap-3">
                <ShoppingCart className="w-5 h-5 text-white/60" />
                <span className="font-bold text-base">Cart</span>
                {count > 0 && <span className="text-[11px] bg-white/8 px-2 py-0.5 rounded-full text-white/40 font-medium">{count} item{count !== 1 ? 's' : ''}</span>}
              </div>
              <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-white/8 flex items-center justify-center transition-colors"><X className="w-4 h-4 text-white/60" /></button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-3">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-white/20 py-20">
                  <ShoppingCart className="w-12 h-12 opacity-20" />
                  <p className="text-sm font-medium">Your cart is empty</p>
                  <button onClick={onClose} className="text-xs underline underline-offset-2 hover:text-white/40 transition-colors">Browse shoes</button>
                </div>
              ) : items.map(item => (
                <div key={`${item.shoeId}-${item.size}`} className="cart-item flex gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/[0.06]">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.gradient} shrink-0 opacity-90`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm">{item.name} <span className="text-white/40 font-normal">{item.subName}</span></p>
                    <p className="text-white/30 text-xs mt-0.5">US Men&apos;s {item.size}</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1.5 bg-white/[0.06] rounded-xl px-2 py-1">
                        <button className="qty-btn !w-6 !h-6 !border-0 !bg-transparent" onClick={() => item.qty > 1 ? onQty(item.shoeId, item.size, item.qty - 1) : onRemove(item.shoeId, item.size)}><Minus className="w-3 h-3" /></button>
                        <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                        <button className="qty-btn !w-6 !h-6 !border-0 !bg-transparent" onClick={() => onQty(item.shoeId, item.size, item.qty + 1)}><Plus className="w-3 h-3" /></button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm">${(item.price * item.qty).toFixed(2)}</span>
                        <button onClick={() => onRemove(item.shoeId, item.size)} className="w-7 h-7 rounded-full hover:bg-red-500/15 text-white/20 hover:text-red-400 flex items-center justify-center transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-5 py-5 border-t border-white/[0.06] space-y-4">
                {total < 100 && (
                  <div className="bg-emerald-500/8 border border-emerald-500/20 rounded-xl px-4 py-2.5 text-xs text-emerald-400 flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 shrink-0" />Add ${(100 - total).toFixed(2)} more for free shipping
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-white/40 text-sm">Subtotal</span>
                  <span className="font-black text-xl">${total.toFixed(2)}</span>
                </div>
                <button className="w-full h-13 py-4 rounded-2xl bg-white text-black font-bold text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition-colors">
                  Checkout <ChevronRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl border border-white/10 text-sm text-white/40 hover:text-white hover:border-white/20 transition-colors font-medium">
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ─── Page ───────────────────────────────────────────────────────────────────

export default function Home() {
  const [idx, setIdx]             = useState(0)
  const [size, setSize]           = useState<number | null>(null)
  const [qty, setQty]             = useState(1)
  const [wishlist, setWishlist]   = useState<Set<string>>(new Set())
  const [cart, setCart]           = useState<CartItem[]>([])
  const [cartOpen, setCartOpen]   = useState(false)
  const [toast, setToast]         = useState({ visible: false, msg: '', ok: true })
  const sizeRef = useRef<HTMLDivElement>(null)

  if (shoes.length === 0) return null
  const shoe = shoes[idx]
  const cartCount  = cart.reduce((s, i) => s + i.qty, 0)
  const isWish     = wishlist.has(shoe.id)
  const unavail    = UNAVAIL[shoe.id] ?? []
  const priceNum   = parseFloat(shoe.buyNowSection.price.replace(/[^0-9.]/g, ''))

  useEffect(() => { setSize(null); setQty(1) }, [idx])

  const toast$ = useCallback((msg: string, ok = true) => {
    setToast({ visible: false, msg, ok })
    setTimeout(() => setToast({ visible: true, msg, ok }), 40)
  }, [])

  const go = (dir: 1 | -1) => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    setIdx(p => (p + dir + shoes.length) % shoes.length)
  }

  const toggleWish = () => {
    setWishlist(prev => {
      const n = new Set(prev)
      if (n.has(shoe.id)) { n.delete(shoe.id); toast$('Removed from wishlist', false) }
      else { n.add(shoe.id); toast$('Added to wishlist ♥') }
      return n
    })
  }

  const addToCart = () => {
    if (!size) {
      toast$('Please select a size', false)
      sizeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setCart(prev => {
      const ex = prev.find(i => i.shoeId === shoe.id && i.size === size)
      if (ex) return prev.map(i => i.shoeId === shoe.id && i.size === size ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { shoeId: shoe.id, name: shoe.name, subName: shoe.subName, size, qty, price: priceNum, gradient: shoe.gradient }]
    })
    toast$(`${shoe.name} US ${size} added to cart!`)
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-white">
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={cart}
        onRemove={(id, s) => setCart(p => p.filter(i => !(i.shoeId === id && i.size === s)))}
        onQty={(id, s, q) => setCart(p => p.map(i => i.shoeId === id && i.size === s ? { ...i, qty: q } : i))} />
      <Toast msg={toast.msg} ok={toast.ok} visible={toast.visible} onClose={() => setToast(t => ({ ...t, visible: false }))} />

      <AnimatePresence mode="wait">
        <motion.div key={shoe.id}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}>

          {/* ══ HERO ══════════════════════════════════════════════════ */}
          <section className="relative w-full">
            <ShoeScrollEngine shoe={shoe} />
            <ShoeTextOverlays shoe={shoe} />

            {/* Scroll cue */}
            <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
              animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/30 font-semibold">Scroll</span>
              <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
            </motion.div>
          </section>

          {/* ══ DETAILS ════════════════════════════════════════════════ */}
          <section className="py-24 md:py-36 px-6 md:px-12 max-w-7xl mx-auto">
            <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}>

              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-8">
                <div className={`h-px w-8 bg-gradient-to-r ${shoe.gradient}`} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">Details</span>
              </div>

              <div className="grid md:grid-cols-2 gap-16 items-start">
                <div>
                  <h3 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-6">
                    {shoe.detailsSection.title}
                  </h3>
                  <p className="text-white/50 text-lg leading-relaxed font-light max-w-lg">
                    {shoe.detailsSection.description}
                  </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 md:gap-6">
                  {shoe.stats.map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.2 }}
                      className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-white/10 transition-colors">
                      <p className={`text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r ${shoe.gradientText}`}>{stat.val}</p>
                      <p className="text-white/30 text-[11px] uppercase tracking-wider mt-2 font-semibold">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </section>

          {/* ══ FEATURES STRIP ════════════════════════════════════════ */}
          <section className="border-y border-white/[0.06] overflow-hidden">
            <motion.div className="flex gap-12 py-5 px-6"
              animate={{ x: [0, -600] }} transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}>
              {[...shoe.features, ...shoe.features, ...shoe.features].map((f, i) => (
                <span key={i} className="flex items-center gap-3 whitespace-nowrap text-sm text-white/30 font-medium shrink-0">
                  <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${shoe.gradient} shrink-0`} />
                  {f}
                </span>
              ))}
            </motion.div>
          </section>

          {/* ══ INNOVATION ════════════════════════════════════════════ */}
          <section className="py-24 md:py-36 relative overflow-hidden">
            {/* Big bg glow */}
            <div className={`absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b ${shoe.gradient} opacity-5 blur-[140px] rounded-full pointer-events-none`} />

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
              <motion.div initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}>

                <div className="flex items-center gap-3 mb-10">
                  <div className={`h-px w-8 bg-gradient-to-r ${shoe.gradient}`} />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">Innovation</span>
                </div>

                <div className="grid md:grid-cols-2 gap-16 items-end">
                  <div>
                    <h3 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-8 whitespace-pre-line">
                      {shoe.innovationSection.title}
                    </h3>

                    {/* Feature pills */}
                    <div className="flex flex-wrap gap-2">
                      {shoe.features.map((f, i) => (
                        <motion.span key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                          className="px-4 py-2 rounded-full border border-white/10 text-[13px] font-medium text-white/60 hover:border-white/20 hover:text-white/80 transition-all duration-200 cursor-default">
                          {f}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  <p className="text-xl md:text-2xl text-white/40 font-light leading-relaxed">
                    {shoe.innovationSection.description}
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ══ BUY NOW ════════════════════════════════════════════════ */}
          <section className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto mb-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="relative rounded-3xl bg-[#0e0e11] border border-white/[0.08] overflow-hidden">

              {/* Corner glows */}
              <div className={`absolute -right-32 -top-32 w-80 h-80 bg-gradient-to-bl ${shoe.gradient} rounded-full blur-[120px] opacity-10 pointer-events-none`} />
              <div className={`absolute -left-20 -bottom-20 w-64 h-64 bg-gradient-to-tr ${shoe.gradient} rounded-full blur-[100px] opacity-10 pointer-events-none`} />

              <div className="relative p-8 md:p-14">

                {/* Top row */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-10">
                  <div>
                    <p className={`text-[11px] font-bold uppercase tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r ${shoe.gradientText} mb-2`}>
                      Available Now
                    </p>
                    <h4 className="text-3xl md:text-5xl font-black tracking-tight">
                      {shoe.name}&nbsp;
                      <span className="text-white/30 font-light">{shoe.subName}</span>
                    </h4>
                    {/* Stars */}
                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
                      <span className="text-xs text-white/30 font-medium">4.9 · 2,400+ reviews</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    {/* Wishlist */}
                    <motion.button whileTap={{ scale: 0.85 }} onClick={toggleWish}
                      className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all ${isWish ? 'border-red-500/50 bg-red-500/10 text-red-400' : 'border-white/10 hover:border-white/20 text-white/30 hover:text-white/60'}`}>
                      <Heart className="w-5 h-5" fill={isWish ? 'currentColor' : 'none'} />
                    </motion.button>
                    {/* Price */}
                    <div className="text-right">
                      <p className="text-4xl font-black tracking-tighter">{shoe.buyNowSection.price}</p>
                      <p className="text-white/30 text-xs mt-0.5">{shoe.buyNowSection.unit} · Free shipping</p>
                    </div>
                  </div>
                </div>

                {/* Tech specs */}
                <div className="grid sm:grid-cols-3 gap-3 mb-10">
                  {shoe.buyNowSection.techSpecs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2.5 px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${shoe.gradient} shrink-0`} />
                      <span className="text-sm text-white/60 font-medium">{spec}</span>
                    </div>
                  ))}
                </div>

                {/* Size picker */}
                <div ref={sizeRef} className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold uppercase tracking-wider text-white/70">
                      Size {size && <span className="text-white font-black">— US {size}</span>}
                    </p>
                    <a href="#" className="text-xs text-white/30 hover:text-white underline underline-offset-2 transition-colors">Size chart</a>
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {ALL_SIZES.map(s => (
                      <button key={s} disabled={unavail.includes(s)}
                        onClick={() => !unavail.includes(s) && setSize(s)}
                        className={`size-btn ${size === s ? 'selected' : ''} ${unavail.includes(s) ? 'unavailable' : ''}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                  {!size && <p className="text-white/20 text-xs mt-2.5">Strikethrough = sold out in this size</p>}
                </div>

                {/* Qty + CTA */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  {/* Qty */}
                  <div className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.08] rounded-2xl px-5 py-3 w-fit">
                    <button className="qty-btn" disabled={qty <= 1} onClick={() => setQty(q => q - 1)}><Minus className="w-3.5 h-3.5" /></button>
                    <span className="font-black w-5 text-center">{qty}</span>
                    <button className="qty-btn" onClick={() => setQty(q => q + 1)}><Plus className="w-3.5 h-3.5" /></button>
                  </div>

                  {/* Add to cart */}
                  <motion.button whileTap={{ scale: 0.98 }} onClick={addToCart}
                    className={`flex-1 h-14 rounded-2xl font-black text-[15px] bg-gradient-to-r ${shoe.gradient} text-white flex items-center justify-center gap-3 hover:opacity-90 active:opacity-75 transition-opacity shadow-lg`}
                    style={{ boxShadow: `0 8px 32px -8px ${shoe.themeColor}60` }}>
                    <ShoppingCart className="w-5 h-5" />
                    {size ? `Add to Cart — US ${size}` : 'Add to Cart'}
                  </motion.button>
                </div>

                {/* Trust row */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/25">
                  <span className="flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" />{shoe.buyNowSection.deliveryPromise}</span>
                  <span className="flex items-center gap-1.5"><RotateCcw className="w-3.5 h-3.5" />{shoe.buyNowSection.returnPolicy}</span>
                  <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5" />Authentic product</span>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ══ NEXT MODEL ════════════════════════════════════════════ */}
          <div className="pb-36 flex flex-col items-center gap-3">
            <p className="text-white/20 text-xs uppercase tracking-[0.2em] font-semibold">Up next</p>
            <motion.button onClick={() => go(1)} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-5 px-8 py-5 rounded-2xl border border-white/[0.08] hover:border-white/15 hover:bg-white/[0.02] transition-all">
              <div>
                <p className="text-sm font-bold text-white/70 group-hover:text-white transition-colors">
                  {shoes[(idx + 1) % shoes.length].name}
                </p>
                <p className="text-xs text-white/30">{shoes[(idx + 1) % shoes.length].subName} · {shoes[(idx + 1) % shoes.length].buyNowSection.price}</p>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/5 transition-all">
                <ArrowRight className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
              </div>
            </motion.button>
          </div>

          <Footer />
        </motion.div>
      </AnimatePresence>

      {/* ══ BOTTOM PILL ════════════════════════════════════════════════ */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-1 p-1.5 pr-4 rounded-full bg-black/80 backdrop-blur-2xl border border-white/[0.08] shadow-2xl">
          <button onClick={() => go(-1)} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors" aria-label="Prev">
            <ArrowLeft className="w-3.5 h-3.5 text-white/60" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-1 px-2">
            {shoes.map((s, i) => (
              <button key={s.id} onClick={() => { window.scrollTo({ top: 0, behavior: 'instant' }); setIdx(i) }}
                aria-label={s.name} title={s.name}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-white' : 'w-1.5 bg-white/20 hover:bg-white/40'}`} />
            ))}
          </div>

          {/* Current name */}
          <AnimatePresence mode="wait">
            <motion.span key={shoe.id} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="text-[12px] font-semibold text-white/50 hidden sm:block pl-1 pr-1">
              {shoe.name}
            </motion.span>
          </AnimatePresence>

          <button onClick={() => go(1)} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors" aria-label="Next">
            <ArrowRight className="w-3.5 h-3.5 text-white/60" />
          </button>
        </div>
      </div>
    </main>
  )
}
