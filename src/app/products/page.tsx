'use client'
import { useState, useMemo, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, Grid3X3, List, X, LayoutGrid } from 'lucide-react'
import { products } from '@/lib/data'
import { FilterState } from '@/types'
import ProductCard from '@/components/product/ProductCard'
import ProductFilter from '@/components/product/ProductFilter'
import Pagination from '@/components/ui/Pagination'

const PER_PAGE = 12

function Content() {
  const sp = useSearchParams()
  const [filters, setFilters] = useState<FilterState>({
    category: sp.get('category') ? [sp.get('category')!] : [],
    brand: sp.get('brand') ? [sp.get('brand')!] : [],
    priceRange: [0, 2000000],
    rating: 0,
    sortBy: (sp.get('sort') as FilterState['sortBy']) || 'popular',
    search: sp.get('search') || '',
    size: [],
  })
  const [page, setPage] = useState(1)
  const [filterOpen, setFilterOpen] = useState(false)
  const [view, setView] = useState<'grid'|'list'>('grid')

  useEffect(() => { setPage(1) }, [filters])

  const filtered = useMemo(() => {
    let r = [...products]
    if (filters.search) { const q = filters.search.toLowerCase(); r = r.filter(p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) }
    if (filters.category.length) r = r.filter(p => filters.category.includes(p.category))
    if (filters.brand.length) r = r.filter(p => filters.brand.includes(p.brand))
    if (filters.size.length) r = r.filter(p => filters.size.some(s => p.sizes.includes(s)))
    r = r.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1])
    if (filters.rating) r = r.filter(p => p.rating >= filters.rating)
    switch (filters.sortBy) {
      case 'price-asc': r.sort((a,b)=>a.price-b.price); break
      case 'price-desc': r.sort((a,b)=>b.price-a.price); break
      case 'rating': r.sort((a,b)=>b.rating-a.rating); break
      case 'newest': r.sort((a,b)=>(b.isNew?1:0)-(a.isNew?1:0)); break
      case 'discount': r.sort((a,b)=>(b.discount||0)-(a.discount||0)); break
      default: r.sort((a,b)=>b.reviewCount-a.reviewCount)
    }
    return r
  }, [filters])

  const totalPages = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE)
  const activeCnt = filters.category.length + filters.brand.length + filters.size.length + (filters.rating>0?1:0)

  const removeFilter = (key: 'category'|'brand'|'size', val: string) =>
    setFilters(f => ({ ...f, [key]: (f[key] as string[]).filter(v => v !== val) }))

  return (
    <div className="min-h-screen pt-6 pb-20">
      {/* Page Header */}
      <div className="bg-gradient-to-b from-rose-950/30 to-transparent mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} className="text-center">
            <h1 className="text-3xl md:text-4xl font-black gradient-text mb-2">همه شلوارها</h1>
            <p className="text-white/35 text-sm">بیش از {products.length} مدل شلوار زنانه از بهترین برندها</p>
          </motion.div>
          <motion.div initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.12 }} className="max-w-xl mx-auto mt-7 relative">
            <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none"/>
            <input value={filters.search} onChange={e => setFilters(f=>({...f,search:e.target.value}))}
              placeholder="جستجو در شلوارها، برندها، سایزها..."
              className="search-input w-full rounded-2xl px-5 py-3.5 pr-11 text-sm"/>
            {filters.search && <button onClick={() => setFilters(f=>({...f,search:''}))} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"><X size={15}/></button>}
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-5 gap-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setFilterOpen(true)} className="lg:hidden flex items-center gap-2 glass px-4 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:text-white transition-all relative">
              <SlidersHorizontal size={13}/><span>فیلتر</span>
              {activeCnt>0 && <span className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-rose-500 text-white text-[9px] rounded-full flex items-center justify-center font-bold">{activeCnt}</span>}
            </button>
            <span className="text-white/35 text-sm"><span className="text-white font-semibold">{filtered.length}</span> محصول</span>
          </div>
          <div className="flex items-center glass rounded-xl p-1 gap-0.5">
            {[{ v:'grid', icon:LayoutGrid },{ v:'list', icon:List }].map(({ v, icon:Icon }) => (
              <button key={v} onClick={() => setView(v as 'grid'|'list')}
                className={`p-2 rounded-lg transition-all ${view===v?'bg-rose-500 text-white':'text-white/35 hover:text-white'}`}>
                <Icon size={14}/>
              </button>
            ))}
          </div>
        </div>

        {/* Active filters */}
        <AnimatePresence>
          {activeCnt>0 && (
            <motion.div initial={{ opacity:0,height:0 }} animate={{ opacity:1,height:'auto' }} exit={{ opacity:0,height:0 }} className="flex flex-wrap gap-2 mb-5">
              {filters.category.map(c => <span key={c} className="flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/25">{c}<button onClick={()=>removeFilter('category',c)}><X size={9}/></button></span>)}
              {filters.brand.map(b => <span key={b} className="flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/25">{b}<button onClick={()=>removeFilter('brand',b)}><X size={9}/></button></span>)}
              {filters.size.map(s => <span key={s} className="flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/25">{s}<button onClick={()=>removeFilter('size',s)}><X size={9}/></button></span>)}
              {filters.rating>0 && <span className="flex items-center gap-1.5 text-[11px] px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/25">⭐ {filters.rating}+<button onClick={()=>setFilters(f=>({...f,rating:0}))}><X size={9}/></button></span>}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-7">
          <ProductFilter filters={filters} onChange={setFilters} mobileOpen={filterOpen} onClose={() => setFilterOpen(false)} total={filtered.length}/>
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {paged.length === 0 ? (
                <motion.div key="empty" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-lg font-bold text-white mb-2">محصولی یافت نشد</h3>
                  <p className="text-white/35 text-sm mb-5">فیلترها را تغییر دهید</p>
                  <button onClick={() => setFilters({ category:[],brand:[],priceRange:[0,2000000],rating:0,sortBy:'popular',search:'',size:[] })}
                    className="btn-primary px-6 py-2.5 rounded-xl text-sm font-semibold">پاک کردن فیلترها</button>
                </motion.div>
              ) : (
                <motion.div key={`${page}-${view}`} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                  className={view==='grid' ? 'products-grid' : 'space-y-3'}>
                  {paged.map((p,i) => <ProductCard key={p.id} product={p} index={i} viewMode={view}/>)}
                </motion.div>
              )}
            </AnimatePresence>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={p => { setPage(p); window.scrollTo({ top:0, behavior:'smooth' }) }}/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-white/30">در حال بارگذاری...</div></div>}><Content/></Suspense>
}
