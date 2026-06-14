'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Home, ShoppingBag, ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-rose-600/08 blur-3xl animate-float"/>
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full bg-purple-600/06 blur-3xl animate-float" style={{animationDelay:'2s'}}/>
      </div>

      <div className="text-center relative z-10 max-w-lg">
        {/* Animated 404 */}
        <div className="relative mb-8">
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="text-[120px] sm:text-[160px] font-black leading-none select-none"
            style={{ WebkitTextStroke: '2px rgba(244,63,94,0.3)', color: 'transparent' }}
          >
            404
          </motion.div>
          <motion.div
            className="absolute inset-0 text-[120px] sm:text-[160px] font-black leading-none select-none gradient-text glitch"
            style={{ opacity: 0.6 }}
          >
            404
          </motion.div>
        </div>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}}>
          <h1 className="text-2xl md:text-3xl font-black text-white mb-3">صفحه پیدا نشد!</h1>
          <p className="text-white/40 text-sm md:text-base leading-relaxed mb-8 max-w-sm mx-auto">
            متأسفانه صفحه‌ای که دنبالش می‌گردید وجود ندارد یا حذف شده است.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-primary px-7 py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
              <Home size={15}/> صفحه اصلی
            </Link>
            <Link href="/products" className="btn-ghost px-7 py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
              <ShoppingBag size={15}/> محصولات
            </Link>
          </div>
        </motion.div>

        {/* Floating items */}
        {['👗','👖','✨','💃','🛍️'].map((emoji, i) => (
          <motion.div key={i}
            className="absolute text-2xl md:text-3xl pointer-events-none select-none"
            style={{ top: `${15 + i * 18}%`, left: i % 2 === 0 ? '5%' : 'auto', right: i % 2 !== 0 ? '5%' : 'auto' }}
            animate={{ y: [0, -12, 0], rotate: [0, i%2===0?10:-10, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 2.5 + i * 0.5, delay: i * 0.3 }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
