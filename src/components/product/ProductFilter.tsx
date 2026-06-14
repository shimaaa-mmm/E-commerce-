'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, SlidersHorizontal, ChevronDown, Star } from 'lucide-react'
import { FilterState } from '@/types'
import { categories, brands, allSizes } from '@/lib/data'

interface Props { filters: FilterState; onChange: (f: FilterState) => void; mobileOpen: boolean; onClose: () => void; total: number }

function Sec({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b border-white/06 pb-4 mb-4 last:border-0 last:mb-0">
      <button onClick={() => setOpen(o => !o)} className="flex items-center justify-between w-full mb-3 group">
        <span className="text-[12px] font-bold text-white/80 uppercase tracking-widest">{title}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={13} className="text-white/30 group-hover:text-white/60 transition-colors"/>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">{children}</motion.div>}
      </AnimatePresence>
    </div>
  )
}

export default function ProductFilter({ filters, onChange, mobileOpen, onClose, total }: Props) {
  const reset = () => onChange({ category: [], brand: [], priceRange: [0, 2000000], rating: 0, sortBy: 'popular', search: filters.search, size: [] })

  const toggleArr = (key: 'category' | 'brand' | 'size', val: string) => {
    if (val === 'همه') { onChange({ ...filters, [key]: [] }); return }
    const arr = filters[key] as string[]
    onChange({ ...filters, [key]: arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val] })
  }

  const Content = () => (
    <div className="p-5">
      {/* Head */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={14} className="text-rose-400"/>
          <span className="text-[13px] font-bold text-white">فیلترها</span>
          <span className="text-[10px] text-white/30 bg-white/05 px-2 py-0.5 rounded-full">{total} محصول</span>
        </div>
        <div className="flex gap-2">
          <button onClick={reset} className="text-[11px] text-rose-400 hover:text-rose-300 transition-colors">پاک کردن</button>
          <button onClick={onClose} className="lg:hidden w-6 h-6 flex items-center justify-center text-white/30 hover:text-white rounded glass"><X size={12}/></button>
        </div>
      </div>

      {/* Sort */}
      <Sec title="مرتب‌سازی">
        <div className="space-y-2">
          {[{ v: 'popular', l: 'محبوب‌ترین' }, { v: 'newest', l: 'جدیدترین' }, { v: 'price-asc', l: 'ارزان‌ترین' }, { v: 'price-desc', l: 'گران‌ترین' }, { v: 'rating', l: 'بالاترین امتیاز' }, { v: 'discount', l: 'بیشترین تخفیف' }].map(({ v, l }) => (
            <label key={v} className="flex items-center gap-2.5 cursor-pointer group">
              <div onClick={() => onChange({ ...filters, sortBy: v as FilterState['sortBy'] })}
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${filters.sortBy === v ? 'border-rose-500 bg-rose-500' : 'border-white/20 group-hover:border-white/40'}`}>
                {filters.sortBy === v && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-1.5 h-1.5 rounded-full bg-white"/>}
              </div>
              <span className={`text-[13px] transition-colors ${filters.sortBy === v ? 'text-white font-semibold' : 'text-white/45 group-hover:text-white/70'}`}>{l}</span>
            </label>
          ))}
        </div>
      </Sec>

      {/* Category */}
      <Sec title="دسته‌بندی">
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => {
            const active = cat === 'همه' ? filters.category.length === 0 : filters.category.includes(cat)
            return <button key={cat} onClick={() => toggleArr('category', cat)} className={`filter-chip ${active ? 'active' : ''}`}>{cat}</button>
          })}
        </div>
      </Sec>

      {/* Brand */}
      <Sec title="برند">
        <div className="space-y-2 max-h-44 overflow-y-auto">
          {brands.filter(b => b !== 'همه').map(brand => {
            const active = filters.brand.includes(brand)
            return (
              <label key={brand} className="flex items-center gap-2.5 cursor-pointer group">
                <div onClick={() => toggleArr('brand', brand)}
                  className={`w-4 h-4 rounded flex items-center justify-center transition-all border ${active ? 'bg-rose-500 border-rose-500' : 'border-white/20 group-hover:border-white/40'}`}>
                  {active && <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5">
                    <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </motion.svg>}
                </div>
                <span className={`text-[13px] transition-colors ${active ? 'text-white font-semibold' : 'text-white/45 group-hover:text-white/70'}`}>{brand}</span>
              </label>
            )
          })}
        </div>
      </Sec>

      {/* Size */}
      <Sec title="سایز">
        <div className="flex flex-wrap gap-2">
          {allSizes.map(s => {
            const active = filters.size.includes(s)
            return <button key={s} onClick={() => toggleArr('size', s)} className={`size-btn ${active ? 'active' : ''}`}>{s}</button>
          })}
        </div>
      </Sec>

      {/* Price */}
      <Sec title="محدوده قیمت">
        <div className="space-y-3">
          <input type="range" min={0} max={2000000} step={50000} value={filters.priceRange[1]}
            onChange={e => onChange({ ...filters, priceRange: [0, Number(e.target.value)] })}/>
          <div className="flex justify-between text-[11px] text-white/35">
            <span>۰</span>
            <span className="text-rose-400 font-semibold">تا {(filters.priceRange[1] / 1000).toLocaleString('fa-IR')} هزار تومان</span>
          </div>
        </div>
      </Sec>

      {/* Rating */}
      <Sec title="حداقل امتیاز">
        <div className="space-y-2">
          {[{ v: 0, l: 'همه' }, { v: 3, l: '۳ ستاره+' }, { v: 4, l: '۴ ستاره+' }, { v: 4.5, l: '۴.۵ ستاره+' }].map(({ v, l }) => (
            <label key={v} className="flex items-center gap-2.5 cursor-pointer group">
              <div onClick={() => onChange({ ...filters, rating: v })}
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${filters.rating === v ? 'border-rose-500 bg-rose-500' : 'border-white/20 group-hover:border-white/40'}`}>
                {filters.rating === v && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-1.5 h-1.5 rounded-full bg-white"/>}
              </div>
              <span className={`text-[13px] flex items-center gap-1 transition-colors ${filters.rating === v ? 'text-white font-semibold' : 'text-white/45 group-hover:text-white/70'}`}>
                {v > 0 && <Star size={11} className="text-amber-400 fill-amber-400"/>} {l}
              </span>
            </label>
          ))}
        </div>
      </Sec>
    </div>
  )

  return (
    <>
      <div className="hidden lg:block w-60 flex-shrink-0">
        <div className="glass rounded-2xl sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto"><Content/></div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 cart-overlay z-40 lg:hidden"/>
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              className="fixed left-0 top-0 h-full w-72 glass-dark z-50 overflow-y-auto lg:hidden"><Content/></motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
