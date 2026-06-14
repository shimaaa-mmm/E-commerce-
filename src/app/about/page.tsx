'use client'
import { motion } from 'framer-motion'
import { Heart, Star, Users, Package, Award, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const team = [
  { name:'سارا محمدی', role:'مدیر فروش', emoji:'👩‍💼' },
  { name:'نیلوفر رضایی', role:'طراح مد', emoji:'👗' },
  { name:'مریم کریمی', role:'پشتیبانی', emoji:'🎧' },
  { name:'زهره احمدی', role:'انبارداری', emoji:'📦' },
]

const stats = [
  { icon:Users, value:'+۵۰ هزار', label:'مشتری راضی' },
  { icon:Package, value:'+۱۰۰۰', label:'مدل شلوار' },
  { icon:Star, value:'۴.۸', label:'میانگین امتیاز' },
  { icon:Award, value:'۵ سال', label:'سابقه فعالیت' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pb-20">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-rose-950/30 to-transparent pointer-events-none"/>
        <div className="absolute top-10 right-1/4 w-72 h-72 rounded-full bg-rose-600/10 blur-3xl animate-float pointer-events-none"/>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative">
          <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}}>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-rose-400 bg-rose-500/10 border border-rose-500/20 px-4 py-1.5 rounded-full mb-5">
              درباره ما
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-5 leading-tight">
              ما عاشق <span className="gradient-text">مد زنانه</span> هستیم
            </h1>
            <p className="text-white/45 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              ولور یک بوتیک آنلاین شلوار زنانه است که در سال ۱۳۹۸ با هدف ارائه بهترین برندهای جهانی با قیمت مناسب در ایران تأسیس شد.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map(({ icon:Icon, value, label }, i) => (
              <motion.div key={label} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
                className="glass rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mx-auto mb-3">
                  <Icon size={20} className="text-rose-400"/>
                </div>
                <p className="text-2xl font-black gradient-text mb-1">{value}</p>
                <p className="text-white/40 text-xs">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass rounded-3xl p-8 md:p-12">
            <h2 className="text-2xl font-black text-white mb-5">داستان ما</h2>
            <div className="space-y-4 text-white/50 text-sm leading-relaxed">
              <p>ولور در سال ۱۳۹۸ توسط یک تیم جوان و علاقه‌مند به مد زنانه تأسیس شد. هدف ما از ابتدا ساده بود: ارائه بهترین شلوارهای زنانه از برترین برندهای جهانی با قیمت عادلانه و ارسال سریع.</p>
              <p>امروز با بیش از ۵۰ هزار مشتری راضی و بیش از هزار مدل شلوار در کاتالوگمان، با افتخار یکی از بزرگترین فروشگاه‌های آنلاین شلوار زنانه در ایران هستیم.</p>
              <p>ما به کیفیت اهمیت می‌دهیم. همه محصولات ما ۱۰۰٪ اصل و دارای ضمانت اصالت هستند. خدمات پس از فروش، مرجوعی آسان و پشتیبانی ۲۴/۷ از ارکان اصلی کار ما هستند.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-black text-white text-center mb-8">تیم ما</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {team.map(({ name, role, emoji }, i) => (
              <motion.div key={name} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
                className="glass rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">{emoji}</div>
                <p className="font-bold text-white text-sm mb-1">{name}</p>
                <p className="text-white/35 text-xs">{role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
            <h2 className="text-2xl font-black text-white mb-3">آماده خرید هستید؟</h2>
            <p className="text-white/35 text-sm mb-6">بهترین شلوارهای زنانه را از فروشگاه ما انتخاب کنید</p>
            <Link href="/products" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm">
              <span>شروع خرید</span><ArrowLeft size={15}/>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
