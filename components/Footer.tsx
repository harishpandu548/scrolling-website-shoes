export default function Footer() {
  const year = new Date().getFullYear()

  const social = [
    { label: 'Instagram', d: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
    { label: 'X', d: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
    { label: 'YouTube', d: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
  ]

  return (
    <footer className="border-t border-white/[0.06] bg-[#09090b] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-black text-xl bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-pink-400 mb-4">
              AeroStep
            </p>
            <p className="text-white/35 text-sm leading-relaxed mb-6">
              Premium performance footwear engineered for those who never stop pushing boundaries.
            </p>
            <div className="flex gap-2.5">
              {social.map(({ label, d }) => (
                <a key={label} href="#" aria-label={label}
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-white/30 hover:bg-white/5 transition-all duration-200">
                  <svg className="w-3.5 h-3.5 fill-white/40 hover:fill-white/80 transition-colors" viewBox="0 0 24 24"><path d={d}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/30 mb-5">Shop</p>
            <ul className="space-y-3">
              {['New Arrivals', 'Running', 'Basketball', 'Lifestyle', 'Sale'].map(item => (
                <li key={item}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors duration-200">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/30 mb-5">Help</p>
            <ul className="space-y-3">
              {['Order Status', 'Shipping Info', 'Returns', 'Size Guide', 'Contact Us'].map(item => (
                <li key={item}><a href="#" className="text-sm text-white/50 hover:text-white transition-colors duration-200">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/30 mb-5">Stay Updated</p>
            <p className="text-sm text-white/40 leading-relaxed mb-4">
              Drops, collabs and early access — in your inbox first.
            </p>
            <div className="flex rounded-xl overflow-hidden border border-white/10 focus-within:border-white/25 transition-colors">
              <input type="email" placeholder="your@email.com"
                className="flex-1 bg-white/5 text-white text-sm px-4 py-3 focus:outline-none placeholder-white/20" />
              <button className="px-4 bg-white/10 hover:bg-white/15 text-white/70 text-sm font-semibold transition-colors shrink-0">
                Join
              </button>
            </div>
            <p className="text-white/20 text-[11px] mt-2.5">No spam. Unsubscribe any time.</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">© {year} AeroStep Inc. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Accessibility'].map(l => (
              <a key={l} href="#" className="text-white/25 text-xs hover:text-white/60 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
