'use client'
import { useState } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Star, Heart, Share2, Shield, Truck, RotateCcw, ChevronRight, Check, Minus, Plus, Ruler, Package } from 'lucide-react'
import { products, formatPrice } from '@/lib/data'
import { useCart } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import ProductCard from '@/components/product/ProductCard'

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === Number(params.id))
  if (!product) notFound()

  const { addItem, setIsOpen } = useCart()
  const { toggle, has } = useWishlist()
  const liked = has(product.id)

  const [selColor, setSelColor] = useState(product.colors[0])
  const [selSize, setSelSize] = useState(product.sizes[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [activeImg, setActiveImg] = useState(product.images[0])
  const [tab, setTab] = useState<'desc'|'size'|'material'>('desc')
  const [heartAnim, setHeartAnim] = useState(false)

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  const handleAdd = () => {
    addItem(product, qty, selColor, selSize)
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  const handleBuyNow = () => {
    addItem(product, qty, selColor, selSize)
    setIsOpen(true)
  }

  const handleColorChange = (color: typeof product.colors[0]) => {
    setSelColor(color)
    setActiveImg(color.image)
  }

  const handleHeart = () => {
    toggle(product.id)
    setHeartAnim(true)
    setTimeout(() => setHeartAnim(false), 400)
  }

  return (
    <div className="min-h-screen pt-6 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-white/30 mb-8">
          <Link href="/" className="hover:text-white transition-colors">خانه</Link>
          <ChevronRight size={11} className="rotate-180"/>
          <Link href="/products" className="hover:text-white transition-colors">محصولات</Link>
          <ChevronRight size={11} className="rotate-180"/>
          <span className="text-white/60">{product.category}</span>
          <ChevronRight size={11} className="rotate-180"/>
          <span className="text-white/80 line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 mb-20">
          {/* Images */}
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}>
            {/* Main image */}
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden glass mb-3">
              <AnimatePresence mode="wait">
                <motion.div key={activeImg}
                  initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }} className="w-full h-full">
                  <Image src={activeImg} alt={product.name} fill className="object-cover" priority/>
                </motion.div>
              </AnimatePresence>

              {/* Badges */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                {product.isNew && <span className="badge-new text-[11px] px-3 py-1">جدید</span>}
                {product.discount && <span className="badge-discount text-[11px] px-3 py-1">{product.discount}٪ تخفیف</span>}
              </div>

              {/* Heart */}
              <button onClick={handleHeart}
                className="absolute top-4 left-4 w-10 h-10 rounded-2xl glass flex items-center justify-center hover:scale-110 transition-transform">
                <motion.div animate={heartAnim ? { scale: [1, 1.5, 0.9, 1] } : {}} transition={{ duration: 0.35 }}>
                  <Heart size={17} className={liked ? 'text-red-400 fill-red-400' : 'text-white/50'}/>
                </motion.div>
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2.5">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(img)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${activeImg === img ? 'border-rose-500 shadow-lg shadow-rose-500/25' : 'border-transparent glass opacity-60 hover:opacity-100'}`}>
                  <Image src={img} alt="" fill className="object-cover"/>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            {/* Top */}
            <div className="flex items-start justify-between mb-3">
              <span className="text-[11px] font-bold text-rose-400 uppercase tracking-widest bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-full">{product.brand}</span>
              <button className="w-9 h-9 rounded-xl glass flex items-center justify-center text-white/40 hover:text-white transition-colors">
                <Share2 size={15}/>
              </button>
            </div>

            <h1 className="text-2xl md:text-3xl font-black text-white mb-3 leading-tight">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(s => <Star key={s} size={14} className={s <= Math.floor(product.rating) ? 'star-fill fill-amber-400' : 'star-empty'}/>)}
              </div>
              <span className="text-amber-400 font-bold text-sm">{product.rating}</span>
              <span className="text-white/30 text-xs">({product.reviewCount.toLocaleString('fa-IR')} نظر)</span>
            </div>

            {/* Price */}
            <div className="glass rounded-2xl p-5 mb-6">
              <div className="flex items-end gap-3">
                <span className="text-3xl font-black gradient-text">{formatPrice(product.price)}</span>
                {product.originalPrice && <span className="text-white/30 line-through text-sm mb-1">{formatPrice(product.originalPrice)}</span>}
              </div>
              {product.discount && product.originalPrice && (
                <p className="text-green-400 text-xs mt-1.5 font-medium">
                  🎉 {formatPrice(product.originalPrice - product.price)} صرفه‌جویی کردید!
                </p>
              )}
            </div>

            {/* Color */}
            <div className="mb-5">
              <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-3">
                رنگ: <span className="text-white normal-case tracking-normal font-semibold">{selColor.name}</span>
              </p>
              <div className="flex items-center gap-2.5">
                {product.colors.map(color => (
                  <button key={color.name} onClick={() => handleColorChange(color)} title={color.name}
                    className={`color-swatch ${selColor.name === color.name ? 'active' : ''}`}
                    style={{ background: color.hex }}/>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-bold text-white/50 uppercase tracking-widest">
                  سایز: <span className="text-white normal-case tracking-normal font-semibold">{selSize}</span>
                </p>
                <button className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 transition-colors">
                  <Ruler size={11}/> راهنمای سایز
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button key={size} onClick={() => setSelSize(size)} className={`size-btn ${selSize === size ? 'active' : ''}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-xs text-white/50 font-medium">تعداد:</span>
              <div className="flex items-center glass rounded-xl overflow-hidden">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/08 transition-all">
                  <Minus size={13}/>
                </button>
                <motion.span key={qty} initial={{ scale: 1.3 }} animate={{ scale: 1 }} className="w-10 text-center font-bold text-white text-sm">{qty}</motion.span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="w-10 h-10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/08 transition-all">
                  <Plus size={13}/>
                </button>
              </div>
              <span className="text-xs text-white/25"><Package size={11} className="inline ml-1"/>{product.stock} عدد موجود</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {product.tags.map(tag => (
                <span key={tag} className="text-[10px] text-white/30 border border-white/08 px-2.5 py-1 rounded-full">#{tag}</span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mb-6">
              <motion.button whileTap={{ scale: 0.96 }} onClick={handleAdd} disabled={product.stock === 0}
                className={`flex-1 py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${added ? 'bg-green-500 text-white' : 'btn-primary text-white'} disabled:opacity-40`}>
                <AnimatePresence mode="wait">
                  {added
                    ? <motion.div key="c" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2"><Check size={15}/>اضافه شد!</motion.div>
                    : <motion.div key="a" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2"><ShoppingBag size={15}/>{product.stock === 0 ? 'ناموجود' : 'افزودن به سبد'}</motion.div>
                  }
                </AnimatePresence>
              </motion.button>
              <motion.button whileTap={{ scale: 0.96 }} onClick={handleBuyNow} disabled={product.stock === 0}
                className="flex-1 py-4 rounded-2xl font-bold text-sm btn-outline disabled:opacity-40">
                خرید فوری
              </motion.button>
            </div>

            {/* Tabs */}
            <div className="glass rounded-2xl overflow-hidden">
              <div className="flex border-b border-white/06">
                {[{ id:'desc', l:'توضیحات' }, { id:'size', l:'راهنمای سایز' }, { id:'material', l:'جنس پارچه' }].map(({ id, l }) => (
                  <button key={id} onClick={() => setTab(id as typeof tab)}
                    className={`flex-1 py-3 text-xs font-semibold transition-all ${tab === id ? 'text-rose-400 border-b-2 border-rose-400' : 'text-white/35 hover:text-white/60'}`}>
                    {l}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="p-5">
                  {tab === 'desc' && <p className="text-white/55 text-sm leading-relaxed">{product.description}</p>}
                  {tab === 'size' && (
                    <div className="space-y-2">
                      <p className="text-white/55 text-sm mb-3">راهنمای انتخاب سایز مناسب:</p>
                      {[['XS','32-34','60-64 کیلو'],['S','36-38','64-68 کیلو'],['M','40-42','68-74 کیلو'],['L','44-46','74-82 کیلو'],['XL','48-50','82-90 کیلو'],['XXL','52-54','90+ کیلو']].map(([s,w,wt]) => (
                        <div key={s} className={`flex items-center gap-4 text-xs py-2 px-3 rounded-lg ${selSize===s?'bg-rose-500/15 text-rose-300':'text-white/40'}`}>
                          <span className="font-bold w-8">{s}</span>
                          <span>دور کمر: {w}</span>
                          <span>{wt}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {tab === 'material' && (
                    <div className="space-y-2 text-sm text-white/55">
                      <p>جنس پارچه: <span className="text-white font-semibold">{product.material || 'ترکیب پارچه‌های با کیفیت'}</span></p>
                      <p className="text-xs leading-relaxed mt-2">دمای شستشو ۳۰ درجه، اتو با دمای پایین. شستشوی دستی توصیه می‌شود. از خشک‌کن استفاده نکنید.</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-3 mt-5">
              {[{ icon: Shield, l: 'ضمانت اصالت' }, { icon: Truck, l: 'ارسال رایگان' }, { icon: RotateCcw, l: '۷ روز مرجوعی' }].map(({ icon: Icon, l }) => (
                <div key={l} className="glass rounded-xl p-3 flex flex-col items-center gap-1.5 text-center">
                  <Icon size={16} className="text-rose-400"/>
                  <span className="text-[10px] text-white/40">{l}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-xl font-black text-white">محصولات مشابه</h2>
              <div className="flex-1 h-px bg-white/06"/>
            </div>
            <div className="products-grid">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i}/>)}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
