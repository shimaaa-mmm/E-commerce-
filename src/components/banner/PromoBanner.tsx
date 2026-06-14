'use client'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'

const slides = [
  { id:1, tag:'🔥 پرفروش‌ترین', title:'جین اسکینی', subtitle:'تا ۳۰٪ تخفیف', desc:'بهترین جین‌های اسکینی برندهای Zara و Levi\'s', cta:'خرید الان', href:'/products?category=جین', accent:'#f43f5e', img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200' },
  { id:2, tag:'✨ جدید', title:'مجلسی پاییزه', subtitle:'کلکسیون ۱۴۰۳', desc:'شلوارهای مجلسی ساتن و حریر برای مناسبت‌های خاص', cta:'مشاهده کلکسیون', href:'/products?category=مجلسی', accent:'#a855f7', img:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200' },
  { id:3, tag:'⚡ تخفیف ویژه', title:'شلوار ورزشی', subtitle:'Nike & Adidas', desc:'لگ و تایتس ورزشی با کیفیت برتر برای هر ورزشی', cta:'همین حالا بخر', href:'/products?category=ورزشی', accent:'#3b82f6', img:'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=1200' },
]

export default function PromoBanner() {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const timer = useRef<NodeJS.Timeout | null>(null)
  const go = (next: number, d = 1) => { setDir(d); setIdx(next) }
  const prev = () => go(idx === 0 ? slides.length - 1 : idx - 1, -1)
  const next = () => go(idx === slides.length - 1 ? 0 : idx + 1, 1)
  useEffect(() => { timer.current = setInterval(() => setIdx(i => i === slides.length - 1 ? 0 : i + 1), 5000); return () => { if(timer.current) clearInterval(timer.current) } }, [])
  const slide = slides[idx]
  return (
    <div className="relative h-[380px] sm:h-[480px] md:h-[540px] rounded-2xl md:rounded-3xl overflow-hidden">
      <AnimatePresence mode="wait" initial={false} custom={dir}>
        <motion.div key={slide.id} custom={dir}
          variants={{ enter: (d:number) => ({ x: d>0?'100%':'-100%', opacity:0 }), center: { x:0, opacity:1 }, exit: (d:number) => ({ x: d>0?'-100%':'100%', opacity:0 }) }}
          initial="enter" animate="center" exit="exit" transition={{ type:'tween', duration:0.5 }}
          className="absolute inset-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage:`url(${slide.img})` }}/>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"/>
          <div className="relative z-10 h-full flex flex-col justify-center px-8 sm:px-14 max-w-lg">
            <motion.span initial={{ opacity:0,y:-10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.1 }} className="inline-block text-[11px] font-bold uppercase tracking-widest mb-3 px-3 py-1.5 rounded-full" style={{ background:`${slide.accent}22`, color:slide.accent, border:`1px solid ${slide.accent}40` }}>{slide.tag}</motion.span>
            <motion.h2 initial={{ opacity:0,y:18 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.18 }} className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-1">{slide.title}</motion.h2>
            <motion.p initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.24 }} className="text-xl sm:text-2xl font-bold mb-2" style={{ color:slide.accent }}>{slide.subtitle}</motion.p>
            <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.32 }} className="text-white/60 text-sm mb-6 leading-relaxed">{slide.desc}</motion.p>
            <motion.div initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.4 }}>
              <Link href={slide.href} className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-sm text-white" style={{ background:`linear-gradient(135deg,${slide.accent},${slide.accent}bb)`, boxShadow:`0 8px 30px ${slide.accent}45` }}>{slide.cta}<ChevronLeft size={15}/></Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
      <button onClick={prev} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/15 transition-all z-20"><ChevronRight size={17}/></button>
      <button onClick={next} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/15 transition-all z-20"><ChevronLeft size={17}/></button>
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_,i) => <button key={i} onClick={() => go(i, i>idx?1:-1)} className={`transition-all duration-300 rounded-full ${i===idx?'w-6 h-2 bg-white':'w-2 h-2 bg-white/30 hover:bg-white/55'}`}/>)}
      </div>
    </div>
  )
}
