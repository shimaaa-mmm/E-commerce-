'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Instagram, Send, Youtube, Phone, Mail, MapPin, CreditCard, Shield, Truck, RotateCcw, ArrowLeft, Zap, Heart } from 'lucide-react'

const cols = {
  shop: { title: 'فروشگاه', links: [
    { l: 'شلوار جین', h: '/products?category=جین' },
    { l: 'شلوار پارچه‌ای', h: '/products?category=پارچه‌ای' },
    { l: 'شلوار ورزشی', h: '/products?category=ورزشی' },
    { l: 'شلوار مجلسی', h: '/products?category=مجلسی' },
    { l: 'شلوار کتان', h: '/products?category=کتان' },
    { l: 'تخفیف‌ها', h: '/products' },
  ]},
  brands: { title: 'برندها', links: [
    { l: 'Zara', h: '/products?brand=Zara' },
    { l: "Levi's", h: "/products?brand=Levi's" },
    { l: 'H&M', h: '/products?brand=H%26M' },
    { l: 'Mango', h: '/products?brand=Mango' },
    { l: 'Nike', h: '/products?brand=Nike' },
    { l: 'Adidas', h: '/products?brand=Adidas' },
  ]},
  help: { title: 'راهنما', links: [
    { l: 'راهنمای سایز', h: '#' },
    { l: 'نحوه سفارش', h: '#' },
    { l: 'پیگیری سفارش', h: '#' },
    { l: 'قوانین مرجوعی', h: '#' },
    { l: 'سوالات متداول', h: '#' },
  ]},
  company: { title: 'شرکت', links: [
    { l: 'درباره ما', h: '/about' },
    { l: 'تماس با ما', h: '/contact' },
    { l: 'حریم خصوصی', h: '#' },
    { l: 'شرایط استفاده', h: '#' },
    { l: 'فرصت‌های شغلی', h: '#' },
  ]},
}

const socials = [
  { icon: Instagram, label: 'اینستاگرام', href: 'https://instagram.com', color: 'hover:text-pink-400' },
  { icon: Send, label: 'تلگرام', href: 'https://t.me', color: 'hover:text-blue-400' },
  { icon: Youtube, label: 'یوتیوب', href: 'https://youtube.com', color: 'hover:text-red-400' },
]

const guarantees = [
  { icon: Shield, title: 'ضمانت اصالت', desc: '۱۰۰٪ محصولات اورجینال' },
  { icon: Truck, title: 'ارسال سریع', desc: '۲ تا ۳ روز کاری' },
  { icon: RotateCcw, title: 'مرجوعی آسان', desc: '۷ روز ضمانت بازگشت' },
  { icon: CreditCard, title: 'پرداخت امن', desc: 'رمزگذاری SSL 256bit' },
]

export default function Footer() {
  return (
    <footer className="footer-root">
      {/* Guarantees */}
      <div className="guarantees-band">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
            {guarantees.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex items-center gap-3">
                <div className="footer-icon-wrap shrink-0">
                  <Icon size={19} className="text-rose-400"/>
                </div>
                <div>
                  <p className="text-[13px] font-bold text-white">{title}</p>
                  <p className="text-[11px] text-white/40 mt-0.5">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="logo-mark-sm"><span className="text-white font-black text-sm">V</span></div>
              <div>
                <span className="block text-[15px] font-black text-white leading-none">ولور</span>
                <span className="block text-[7px] tracking-[0.28em] uppercase text-rose-400/60 mt-0.5">Velour Women</span>
              </div>
            </Link>
            <p className="text-white/35 text-xs leading-relaxed mb-5 max-w-xs">
              بوتیک آنلاین شلوار زنانه. بهترین برندهای جهانی با کیفیت اصیل و ارسال سریع به سراسر ایران.
            </p>
            <div className="flex items-center gap-2 mb-6">
              {socials.map(({ icon: Icon, label, href, color }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`footer-social ${color}`}>
                  <Icon size={15}/>
                </a>
              ))}
            </div>
            {/* Newsletter */}
            <div>
              <p className="text-[11px] font-semibold text-white/50 mb-2">خبرنامه — اولین باش</p>
              <div className="flex gap-1.5">
                <input type="email" placeholder="ایمیل شما" className="footer-input flex-1" style={{ fontSize: 12 }}/>
                <button className="footer-subscribe-btn"><ArrowLeft size={14}/></button>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.values(cols).map(({ title, links }) => (
            <div key={title} className="col-span-1">
              <h4 className="text-[13px] font-bold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(({ l, h }) => (
                  <li key={l}>
                    <Link href={h} className="text-[12px] text-white/35 hover:text-rose-300 transition-colors">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="mt-10 pt-8 border-t border-white/06 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Phone, label: '۰۲۱-۸۸۱۲۳۴۵۶', sub: 'شنبه–پنج‌شنبه ۹–۱۸' },
            { icon: Mail, label: 'info@velour.ir', sub: 'پاسخ در کمتر از ۲۴ ساعت' },
            { icon: MapPin, label: 'تهران، خیابان ولیعصر', sub: 'شعبه مرکزی' },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="footer-contact-icon"><Icon size={14} className="text-rose-400"/></div>
              <div>
                <p className="text-[12px] font-medium text-white/60">{label}</p>
                <p className="text-[11px] text-white/25 mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-white/06 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-white/20">© ۱۴۰۳ ولور. تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-1.5">
            {['شتاب', 'سامانه پرداخت', 'زرین‌پال', 'IDpay'].map(p => (
              <span key={p} className="text-[9px] text-white/25 border border-white/08 px-2 py-1 rounded-md">{p}</span>
            ))}
          </div>
          <p className="text-[11px] text-white/20 flex items-center gap-1">
            ساخته شده با <Heart size={9} className="text-rose-500"/> در ایران
          </p>
        </div>
      </div>
    </footer>
  )
}
