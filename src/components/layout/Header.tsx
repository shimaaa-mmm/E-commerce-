'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Search, Heart, User, Menu, X, ChevronDown, Phone, Truck, Tag, Sparkles } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

const navLinks = [
    {
        label: 'محصولات', href: '/products',
        mega: [
            { title: 'جین', items: ['اسکینی', 'بوت‌کات', 'مام‌جین', 'استریت'], href: '/products?category=جین' },
            { title: 'پارچه‌ای', items: ['کلاش', 'فلر', 'پرنسسی', 'کتان'], href: '/products?category=پارچه‌ای' },
            { title: 'ورزشی', items: ['لگ', 'تایتس', 'شلوارک', 'ترکینگ'], href: '/products?category=ورزشی' },
            { title: 'مجلسی', items: ['ساتن', 'حریر', 'توری', 'مخمل'], href: '/products?category=مجلسی' },
        ],
    },
    { label: 'جدیدترین‌ها', href: '/products?sort=newest' },
    { label: 'تخفیف‌ها', href: '/products?sort=discount' },
    { label: 'درباره ما', href: '/about' },
    { label: 'تماس', href: '/contact' },
]

export default function Header() {
    const { totalItems, setIsOpen } = useCart()
    const { ids } = useWishlist()
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const [mega, setMega] = useState<string | null>(null)
    const [searchVal, setSearchVal] = useState('')

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 10)
        window.addEventListener('scroll', fn)
        return () => window.removeEventListener('scroll', fn)
    }, [])

    return (
        <>
            {/* Top Bar */}
            <div className="top-bar hidden md:block relative z-60">
                <div className="max-w-[100rem] mx-auto px-6 flex items-center justify-between h-9">
                    <div className="flex items-center gap-6 text-xs text-rose-100/75">
                        <span className="flex items-center gap-1.5"><Truck size={11} />ارسال رایگان بالای ۵۰۰ هزار تومان</span>
                        <span className="flex items-center gap-1.5"><Tag size={11} />کد تخفیف: <strong className="text-white font-mono tracking-wider">VELOUR20</strong></span>
                    </div>
                    <div className="flex items-center gap-5 text-xs text-rose-100/75">
                        <Link href="/login" className="hover:text-white transition-colors">ورود / ثبت‌نام</Link>
                        <span className="flex items-center gap-1.5"><Phone size={11} />۰۲۱-۸۸۱۲۳۴۵۶</span>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <header className={`sticky top-0 z-50 transition-all duration-400 ${scrolled ? 'header-scrolled' : 'header-transparent'}`}>
                <div className="max-w-[100rem] mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16 md:h-[68px] gap-4">

                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
                            <motion.div className="logo-mark" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <span className="text-white font-black text-lg">V</span>
                            </motion.div>
                            <div className="hidden sm:block">
                                <span className="block text-[17px] font-black tracking-tight text-white leading-none">ولور</span>
                                <span className="block text-[8px] tracking-[0.28em] uppercase text-rose-300/70 leading-none mt-0.5">Velour Women</span>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-0.5">
                            {navLinks.map(link => (
                                <div key={link.label} className="relative"
                                    onMouseEnter={() => link.mega && setMega(link.label)}
                                    onMouseLeave={() => setMega(null)}>
                                    <Link href={link.href}
                                        className={`nav-link flex items-center gap-1.5 px-4 py-2 text-sm font-medium ${mega === link.label ? 'nav-link-active' : ''}`}>
                                        {link.label}
                                        {link.mega && (
                                            <motion.span animate={{ rotate: mega === link.label ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                                <ChevronDown size={12} />
                                            </motion.span>
                                        )}
                                    </Link>
                                    <AnimatePresence>
                                        {link.mega && mega === link.label && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                                                transition={{ duration: 0.16 }}
                                                className="mega-menu absolute top-full right-0 mt-1.5 w-[480px] rounded-2xl p-6 grid grid-cols-4 gap-5">
                                                {link.mega.map(cat => (
                                                    <div key={cat.title}>
                                                        <Link href={cat.href} className="block text-[10px] font-bold text-white/40 uppercase tracking-widest mb-3 hover:text-rose-400 transition-colors">
                                                            {cat.title}
                                                        </Link>
                                                        <ul className="space-y-2">
                                                            {cat.items.map(item => (
                                                                <li key={item}>
                                                                    <Link href={`/products?search=${encodeURIComponent(item)}`} className="text-[13px] text-white/70 hover:text-rose-300 transition-colors block">
                                                                        {item}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center gap-1 sm:gap-1.5">
                            <button onClick={() => setSearchOpen(s => !s)} className="header-icon-btn" aria-label="جستجو">
                                <AnimatePresence mode="wait">
                                    <motion.div key={searchOpen ? 'x' : 's'} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}>
                                        {searchOpen ? <X size={17} /> : <Search size={17} />}
                                    </motion.div>
                                </AnimatePresence>
                            </button>

                            <Link href="/wishlist" className="header-icon-btn relative hidden sm:flex" aria-label="علاقه‌مندی‌ها">
                                <Heart size={17} />
                                <AnimatePresence>
                                    {ids.length > 0 && (
                                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                                            className="absolute -top-1 -left-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                                            {ids.length}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </Link>

                            <Link href="/login" className="header-icon-btn hidden sm:flex" aria-label="حساب"><User size={17} /></Link>

                            <motion.button onClick={() => setIsOpen(true)} className="header-cart-btn" aria-label="سبد" whileTap={{ scale: 0.92 }}>
                                <ShoppingBag size={18} />
                                <AnimatePresence>
                                    {totalItems > 0 && (
                                        <motion.span key="b" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="cart-badge">
                                            {totalItems}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </motion.button>

                            <button onClick={() => setMobileOpen(o => !o)} className="header-icon-btn lg:hidden" aria-label="منو">
                                <AnimatePresence mode="wait">
                                    <motion.div key={mobileOpen ? 'x' : 'm'} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.15 }}>
                                        {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                                    </motion.div>
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>

                    {/* Search */}
                    <AnimatePresence>
                        {searchOpen && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                <div className="pb-4 pt-1">
                                    <div className="relative max-w-xl mx-auto">
                                        <Search size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" />
                                        <input autoFocus value={searchVal} onChange={e => setSearchVal(e.target.value)}
                                            onKeyDown={e => { if (e.key === 'Enter' && searchVal.trim()) window.location.href = `/products?search=${encodeURIComponent(searchVal)}` }}
                                            placeholder="جستجو در شلوارها، برندها، سایزها..." className="search-input w-full rounded-xl px-4 py-3 pr-11 text-sm" />
                                        {searchVal && <button onClick={() => setSearchVal('')} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white"><X size={14} /></button>}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            className="mobile-menu overflow-hidden lg:hidden border-t border-white/10">
                            <div className="px-4 py-4 space-y-1">
                                {navLinks.map(link => (
                                    <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-white/75 hover:text-white hover:bg-white/08 transition-all">
                                        {link.label}
                                    </Link>
                                ))}
                                <div className="h-px bg-white/08 my-2" />
                                <div className="flex gap-2 px-2 pt-1">
                                    <Link href="/login" onClick={() => setMobileOpen(false)} className="flex-1 py-2.5 rounded-xl text-center text-sm font-semibold btn-outline">ورود</Link>
                                    <Link href="/register" onClick={() => setMobileOpen(false)} className="flex-1 py-2.5 rounded-xl text-center text-sm font-semibold btn-primary">ثبت‌نام</Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>
        </>
    )
}
