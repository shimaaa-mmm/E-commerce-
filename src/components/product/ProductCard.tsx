'use client'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Heart, Eye, Check, Star } from 'lucide-react'
import { useCart, Product } from '@/context/CartContext'
import { useWishlist } from '@/context/WishlistContext'
import { formatPrice } from '@/lib/data'

interface Props { product: Product; index?: number; viewMode?: 'grid' | 'list' }

export default function ProductCard({ product, index = 0, viewMode = 'grid' }: Props) {
  const { addItem } = useCart()
  const { toggle, has } = useWishlist()
  const [added, setAdded] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [heartAnim, setHeartAnim] = useState(false)
  const liked = has(product.id)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    if (added) return
    addItem(product, 1, product.colors[0], product.sizes[0])
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleHeart = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation()
    toggle(product.id)
    setHeartAnim(true)
    setTimeout(() => setHeartAnim(false), 400)
  }

  if (viewMode === 'list') {
    return (
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}
        className="product-card flex gap-4 p-3">
        <Link href={`/products/${product.id}`} className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-xl overflow-hidden flex-shrink-0 bg-white/05">
          <Image src={product.image} alt={product.name} fill className="object-cover"/>
          {product.discount && <span className="absolute top-1.5 right-1.5 badge-discount">{product.discount}%</span>}
        </Link>
        <div className="flex-1 min-w-0 py-1">
          <p className="text-[11px] text-rose-400 font-medium">{product.brand}</p>
          <Link href={`/products/${product.id}`}>
            <h3 className="font-semibold text-white text-sm leading-snug hover:text-rose-300 transition-colors mt-0.5 line-clamp-2">{product.name}</h3>
          </Link>
          <div className="flex items-center gap-1 mt-1.5">
            {[1,2,3,4,5].map(s => <Star key={s} size={10} className={s <= Math.floor(product.rating) ? 'star-fill fill-amber-400' : 'star-empty'}/>)}
            <span className="text-[10px] text-white/30 mr-1">({product.reviewCount.toLocaleString('fa-IR')})</span>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <span className="font-bold text-white text-sm">{formatPrice(product.price)}</span>
            {product.originalPrice && <span className="text-[11px] text-white/30 line-through">{formatPrice(product.originalPrice)}</span>}
          </div>
          <div className="flex items-center gap-2 mt-3">
            <button onClick={handleAdd} className={`btn-primary px-4 py-2 rounded-xl text-[12px] font-semibold flex items-center gap-1.5 ${added ? 'bg-green-500' : ''}`}>
              {added ? <><Check size={12}/> اضافه شد</> : <><ShoppingBag size={12}/> افزودن</>}
            </button>
            <button onClick={handleHeart} className="w-8 h-8 rounded-xl glass flex items-center justify-center">
              <Heart size={13} className={liked ? 'text-red-400 fill-red-400' : 'text-white/40'}/>
            </button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      className="product-card group">
      <Link href={`/products/${product.id}`}>
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-white/05 to-white/02">
          <motion.div animate={{ scale: hovered ? 1.07 : 1 }} transition={{ duration: 0.45 }} className="w-full h-full">
            <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"/>
          </motion.div>
          <motion.div animate={{ opacity: hovered ? 1 : 0 }} className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"/>

          {/* Top badges */}
          <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
            {product.isNew && <span className="badge-new">جدید</span>}
            {product.discount && <span className="badge-discount">{product.discount}٪</span>}
          </div>

          {/* Heart */}
          <button onClick={handleHeart}
            className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full glass flex items-center justify-center transition-all hover:scale-110">
            <motion.div animate={heartAnim ? { scale: [1, 1.5, 0.9, 1] } : {}} transition={{ duration: 0.35 }}>
              <Heart size={13} className={liked ? 'text-red-400 fill-red-400' : 'text-white/60'}/>
            </motion.div>
          </button>

          {/* Hover actions */}
          <AnimatePresence>
            {hovered && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
                className="absolute bottom-3 left-3 right-3 flex gap-2">
                <motion.button onClick={handleAdd} whileTap={{ scale: 0.94 }}
                  className={`flex-1 py-2.5 rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 transition-all ${added ? 'bg-green-500 text-white' : 'btn-primary text-white'}`}>
                  <AnimatePresence mode="wait">
                    {added
                      ? <motion.div key="c" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1"><Check size={12}/> اضافه شد</motion.div>
                      : <motion.div key="a" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-1"><ShoppingBag size={12}/> افزودن</motion.div>
                    }
                  </AnimatePresence>
                </motion.button>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.9 }}>
                  <Link href={`/products/${product.id}`} onClick={e => e.stopPropagation()}
                    className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/70 hover:text-white transition-colors">
                    <Eye size={14}/>
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Color swatches */}
          {product.colors.length > 1 && (
            <div className="absolute bottom-3 right-3 flex gap-1">
              {product.colors.slice(0, 4).map(c => (
                <div key={c.name} className="w-4 h-4 rounded-full border border-white/30" style={{ background: c.hex }} title={c.name}/>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-3 md:p-4">
          <p className="text-[10px] text-rose-400 font-semibold uppercase tracking-wide mb-1">{product.brand}</p>
          <h3 className="text-[13px] font-semibold text-white/85 leading-snug line-clamp-2 group-hover:text-white transition-colors mb-2">{product.name}</h3>
          <div className="flex items-center gap-1 mb-2.5">
            {[1,2,3,4,5].map(s => <Star key={s} size={9} className={s <= Math.floor(product.rating) ? 'star-fill fill-amber-400' : 'star-empty'}/>)}
            <span className="text-[9px] text-white/25 mr-1">({product.reviewCount.toLocaleString('fa-IR')})</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-white text-[13px] sm:text-sm">{formatPrice(product.price)}</p>
              {product.originalPrice && <p className="text-[10px] text-white/30 line-through">{formatPrice(product.originalPrice)}</p>}
            </div>
            {product.stock <= 5 && product.stock > 0 && (
              <span className="text-[10px] text-orange-400 bg-orange-400/10 px-2 py-0.5 rounded-full whitespace-nowrap">فقط {product.stock} عدد</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
