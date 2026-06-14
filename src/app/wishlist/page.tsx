'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingBag, ArrowLeft, Trash2 } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'
import { useCart } from '@/context/CartContext'
import { products, formatPrice } from '@/lib/data'
import Image from 'next/image'
import Link from 'next/link'

export default function WishlistPage() {
  const { ids, toggle } = useWishlist()
  const { addItem } = useCart()
  const items = products.filter(p => ids.includes(p.id))

  return (
    <div className="min-h-screen pt-8 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="mb-10">
          <div className="flex items-center gap-3 mb-1">
            <Heart size={22} className="text-rose-400"/>
            <h1 className="text-2xl md:text-3xl font-black text-white">علاقه‌مندی‌ها</h1>
          </div>
          <p className="text-white/35 text-sm">{items.length} محصول ذخیره شده</p>
        </motion.div>

        {items.length === 0 ? (
          <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} className="flex flex-col items-center justify-center py-28 text-center">
            <motion.div animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:2.5}}
              className="w-24 h-24 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center mb-6">
              <Heart size={36} className="text-rose-400/50"/>
            </motion.div>
            <h2 className="text-xl font-bold text-white mb-2">لیست خالی است</h2>
            <p className="text-white/35 text-sm mb-8">محصولات موردعلاقه‌ات را ذخیره کن</p>
            <Link href="/products" className="btn-primary px-8 py-3.5 rounded-2xl font-bold text-sm flex items-center gap-2">
              <ShoppingBag size={15}/> مشاهده محصولات
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <AnimatePresence>
              {items.map((product, i) => (
                <motion.div key={product.id} layout
                  initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}}
                  exit={{opacity:0,scale:0.8}} transition={{delay:i*0.05}}
                  className="product-card group">
                  <Link href={`/products/${product.id}`}>
                    <div className="relative aspect-[3/4] overflow-hidden bg-white/05">
                      <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-400"/>
                      {product.discount && <span className="absolute top-2 right-2 badge-discount">{product.discount}٪</span>}
                      <button onClick={e=>{e.preventDefault();toggle(product.id)}}
                        className="absolute top-2 left-2 w-8 h-8 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
                        <Trash2 size={12} className="text-red-400"/>
                      </button>
                    </div>
                    <div className="p-3">
                      <p className="text-[10px] text-rose-400 font-semibold mb-0.5">{product.brand}</p>
                      <p className="text-[12px] text-white font-semibold line-clamp-2 mb-2">{product.name}</p>
                      <p className="text-[13px] font-bold text-white mb-2">{formatPrice(product.price)}</p>
                    </div>
                  </Link>
                  <div className="px-3 pb-3">
                    <button onClick={()=>addItem(product,1,product.colors[0],product.sizes[0])}
                      className="btn-primary w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5">
                      <ShoppingBag size={12}/> افزودن به سبد
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
