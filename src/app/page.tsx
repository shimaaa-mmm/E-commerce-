'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowLeft, Sparkles, TrendingUp, Star, ChevronLeft, Flame, Gift } from 'lucide-react'
import { products } from '@/lib/data'
import ProductCard from '@/components/product/ProductCard'
import PromoBanner from '@/components/banner/PromoBanner'

const featured = products.filter(p => p.isFeatured).slice(0, 8)
const newest = products.filter(p => p.isNew).slice(0, 4)
const discounted = [...products].sort((a, b) => (b.discount || 0) - (a.discount || 0)).slice(0, 4)

function InView({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: 'easeOut' }} className={className}>
      {children}
    </motion.div>
  )
}

function SecHead({ title, sub, href, icon: Icon }: { title: string; sub?: string; href?: string; icon?: React.ElementType }) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          {Icon && <Icon size={18} className="text-rose-400" />}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">{title}</h2>
        </div>
        {sub && <p className="text-white/35 text-sm">{sub}</p>}
      </div>
      {href && (
        <Link href={href} className="flex items-center gap-1 text-sm text-rose-400 hover:text-rose-300 transition-colors group">
          <span>همه</span><ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  )
}

const cats = [
  { label: 'جین', emoji: '👖', href: '/products?category=جین', color: 'from-blue-600/20 to-blue-800/10', border: 'border-blue-500/20' },
  { label: 'پارچه‌ای', emoji: '✨', href: '/products?category=پارچه‌ای', color: 'from-rose-600/20 to-rose-800/10', border: 'border-rose-500/20' },
  { label: 'ورزشی', emoji: '🏃‍♀️', href: '/products?category=ورزشی', color: 'from-green-600/20 to-green-800/10', border: 'border-green-500/20' },
  { label: 'مجلسی', emoji: '💎', href: '/products?category=مجلسی', color: 'from-purple-600/20 to-purple-800/10', border: 'border-purple-500/20' },
  { label: 'کتان', emoji: '🌿', href: '/products?category=کتان', color: 'from-amber-600/20 to-amber-800/10', border: 'border-amber-500/20' },
  { label: 'چرم', emoji: '🖤', href: '/products?category=چرم', color: 'from-slate-600/20 to-slate-800/10', border: 'border-slate-500/20' },
]

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-1/4 w-80 h-80 rounded-full bg-rose-600/12 blur-3xl animate-float" />
          <div className="absolute bottom-20 left-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-rose-500/08 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(244,63,94,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(244,63,94,.6) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full py-24">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 glass-rose px-4 py-2 rounded-full text-sm text-rose-300 mb-8">
              <Sparkles size={13} className="text-rose-400" /><span>بیش از ۱۰۰۰ مدل شلوار زنانه</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.7 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.05] mb-6">
              <span className="text-white">استایل</span><br />
              <span className="gradient-text">بی‌نظیر</span><br />
              <span className="text-white/60 text-4xl sm:text-5xl md:text-6xl">برای هر روز</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}
              className="text-white/45 text-base sm:text-lg leading-relaxed mb-10 max-w-lg">
              برترین شلوارهای زنانه از برندهای جهانی. جین، پارچه‌ای، ورزشی و مجلسی — همه اینجاست.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44 }} className="flex flex-wrap gap-4">
              <Link href="/products" className="btn-primary px-8 py-4 rounded-2xl font-bold text-base flex items-center gap-2 group">
                <span>خرید کنید</span><ArrowLeft size={17} className="group-hover:-translate-x-1 transition-transform" />
              </Link>
              <Link href="/products?sort=newest" className="btn-ghost px-8 py-4 rounded-2xl font-bold text-base">
                جدیدترین‌ها
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-8 mt-12">
              {[{ v: '+۱۰۰۰', l: 'مدل' }, { v: '+۵۰K', l: 'مشتری' }, { v: '۴.۸★', l: 'امتیاز' }].map(({ v, l }) => (
                <div key={l} className="text-center">
                  <p className="text-xl font-black gradient-text">{v}</p>
                  <p className="text-[11px] text-white/30 mt-0.5">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5">
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="w-5 h-8 rounded-full border-2 border-white/15 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-rose-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* Banner */}
      <section className="py-6 md:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InView><PromoBanner /></InView>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InView><SecHead title="دسته‌بندی‌ها" sub="هر استایلی که دوست داری" href="/products" icon={Sparkles} /></InView>
          <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
            {cats.map(({ label, emoji, href, color, border }, i) => (
              <InView key={label} delay={i * 0.06}>
                <Link href={href}>
                  <motion.div whileHover={{ y: -4, scale: 1.03 }} whileTap={{ scale: .97 }}
                    className={`rounded-2xl p-4 text-center border ${border} bg-gradient-to-br ${color} cursor-pointer transition-all hover:shadow-lg`}>
                    <div className="text-3xl sm:text-4xl mb-2">{emoji}</div>
                    <p className="text-white/80 text-[12px] sm:text-sm font-semibold">{label}</p>
                  </motion.div>
                </Link>
              </InView>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InView><SecHead title="محصولات ویژه" sub="انتخاب‌های خاص تیم ما" href="/products" icon={Star} /></InView>
          <div className="products-grid">
            {featured.map((p, i) => <InView key={p.id} delay={i * 0.05}><ProductCard product={p} index={i} /></InView>)}
          </div>
        </div>
      </section>

      {/* Mid Banner */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InView>
            <motion.div whileHover={{ scale: 1.01 }} className="relative rounded-3xl overflow-hidden py-14 px-8 md:px-16 text-center"
              style={{ background: 'linear-gradient(135deg,#4c0519 0%,#9f1239 40%,#be123c 70%,#e11d48 100%)' }}>
              <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%,#fda4af 0%,transparent 60%),radial-gradient(circle at 80% 50%,#ff6b9d 0%,transparent 60%)' }} />
              <div className="relative z-10">
                <span className="inline-block bg-white/10 text-white text-xs px-4 py-1.5 rounded-full mb-4 border border-white/20 font-semibold tracking-wide">
                  🎉 تخفیف ویژه هفته
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-3">تا ۴۰٪ تخفیف روی جین‌ها</h2>
                <p className="text-rose-100/70 text-sm md:text-base mb-8">فقط تا آخر هفته — این فرصت رو از دست نده!</p>
                <Link href="/products?category=جین" className="inline-flex items-center gap-2 bg-white text-rose-700 px-8 py-3.5 rounded-2xl font-bold text-sm hover:bg-rose-50 transition-colors">
                  <Gift size={16} /> خرید با تخفیف
                </Link>
              </div>
            </motion.div>
          </InView>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InView><SecHead title="جدیدترین‌ها" sub="تازه‌واردهای فروشگاه" href="/products?sort=newest" icon={TrendingUp} /></InView>
          <div className="products-grid">
            {newest.map((p, i) => <InView key={p.id} delay={i * 0.06}><ProductCard product={p} index={i} /></InView>)}
          </div>
        </div>
      </section>

      {/* Most Discounted */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <InView><SecHead title="بیشترین تخفیف" sub="قبل از تموم شدن بخر!" href="/products" icon={Flame} /></InView>
          <div className="products-grid">
            {discounted.map((p, i) => <InView key={p.id} delay={i * 0.06}><ProductCard product={p} index={i} /></InView>)}
          </div>
        </div>
      </section>

      {/* Marquee brands */}
      <section className="py-10 border-y border-white/05">
        <div className="overflow-hidden">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {['Zara', "Levi's", 'H&M', 'Mango', 'Nike', 'Adidas', 'Pull&Bear', 'Massimo Dutti', 'Zara', "Levi's", 'H&M', 'Mango', 'Nike', 'Adidas', 'Pull&Bear', 'Massimo Dutti'].map((b, i) => (
              <span key={i} className="text-white/15 text-2xl font-black uppercase tracking-wider flex-shrink-0">{b}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
