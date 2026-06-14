'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, Truck, Shield } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/data'

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems, clearCart } = useCart()
  const discount = Math.round(totalPrice * 0.05)
  const final = totalPrice - discount

  if (items.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:'spring',damping:14}}>
        <motion.div animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:2.5}} className="w-28 h-28 rounded-full glass flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={44} className="text-white/20"/>
        </motion.div>
        <h2 className="text-2xl font-black text-white mb-3">سبد خرید خالی است</h2>
        <p className="text-white/35 text-sm mb-8">هنوز چیزی اضافه نکردید!</p>
        <Link href="/products" className="btn-primary px-8 py-3.5 rounded-2xl font-bold text-sm inline-flex items-center gap-2">
          <ShoppingBag size={15}/> مشاهده محصولات
        </Link>
      </motion.div>
    </div>
  )

  return (
    <div className="min-h-screen pt-6 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white">سبد خرید</h1>
            <p className="text-white/35 text-sm mt-0.5">{totalItems} محصول</p>
          </div>
          <button onClick={clearCart} className="text-sm text-white/30 hover:text-red-400 transition-colors flex items-center gap-1.5">
            <Trash2 size={13}/> پاک کردن سبد
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            <AnimatePresence>
              {items.map((item, i) => (
                <motion.div key={`${item.product.id}-${item.selectedColor.name}-${item.selectedSize}`}
                  layout initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,x:-30,height:0}}
                  transition={{delay:i*0.05}} className="glass rounded-2xl p-4 flex gap-4">
                  <Link href={`/products/${item.product.id}`} className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0 bg-white/05">
                    <Image src={item.selectedColor.image||item.product.image} alt={item.product.name} fill className="object-cover"/>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="text-[10px] text-rose-400 font-semibold mb-0.5">{item.product.brand}</p>
                        <Link href={`/products/${item.product.id}`}>
                          <h3 className="font-semibold text-white text-sm line-clamp-2 hover:text-rose-300 transition-colors">{item.product.name}</h3>
                        </Link>
                        <div className="flex gap-1.5 mt-1.5">
                          <span className="text-[10px] text-white/40 bg-white/05 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full inline-block" style={{background:item.selectedColor.hex}}/>
                            {item.selectedColor.name}
                          </span>
                          <span className="text-[10px] text-white/40 bg-white/05 px-2 py-0.5 rounded-full">{item.selectedSize}</span>
                        </div>
                      </div>
                      <button onClick={()=>removeItem(item.product.id,item.selectedColor.name,item.selectedSize)}
                        className="w-8 h-8 flex-shrink-0 flex items-center justify-center text-white/25 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all">
                        <Trash2 size={14}/>
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center glass rounded-xl overflow-hidden">
                        <button onClick={()=>updateQuantity(item.product.id,item.selectedColor.name,item.selectedSize,item.quantity-1)}
                          className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/08 transition-all">
                          <Minus size={12}/>
                        </button>
                        <motion.span key={item.quantity} initial={{scale:1.3}} animate={{scale:1}}
                          className="w-8 text-center text-sm font-bold text-white">{item.quantity}</motion.span>
                        <button onClick={()=>updateQuantity(item.product.id,item.selectedColor.name,item.selectedSize,item.quantity+1)}
                          className="w-8 h-8 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/08 transition-all">
                          <Plus size={12}/>
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-white text-sm">{formatPrice(item.product.price * item.quantity)}</p>
                        {item.quantity > 1 && <p className="text-[10px] text-white/30">{formatPrice(item.product.price)} هر عدد</p>}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <Link href="/products" className="flex items-center gap-2 text-sm text-white/30 hover:text-rose-400 transition-colors mt-2 group">
              <ArrowRight size={13} className="group-hover:-translate-x-1 transition-transform"/>
              <span>ادامه خرید</span>
            </Link>
          </div>

          {/* Summary */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="lg:col-span-1">
            <div className="glass rounded-2xl p-6 sticky top-24 space-y-4">
              <h2 className="font-bold text-white text-lg">خلاصه سفارش</h2>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/25"/>
                  <input type="text" placeholder="کد تخفیف" className="input-field pr-9 py-2.5 text-xs rounded-xl"/>
                </div>
                <button className="px-4 py-2.5 rounded-xl btn-outline text-xs font-semibold flex-shrink-0">اعمال</button>
              </div>
              <div className="space-y-2.5 pt-1">
                <div className="flex justify-between text-sm"><span className="text-white/40">جمع سبد</span><span className="text-white/70">{formatPrice(totalPrice)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-white/40">تخفیف (۵٪)</span><span className="text-green-400">- {formatPrice(discount)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-white/40">ارسال</span><span className="text-green-400 flex items-center gap-1"><Truck size={11}/>رایگان</span></div>
                <div className="h-px bg-white/06"/>
                <div className="flex justify-between font-bold"><span className="text-white">مبلغ نهایی</span><span className="gradient-text text-lg">{formatPrice(final)}</span></div>
              </div>
              <Link href="/checkout" className="btn-primary w-full py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
                <span>ادامه خرید</span><ArrowRight size={15} className="rotate-180"/>
              </Link>
              <div className="flex items-center justify-center gap-2 text-xs text-white/25">
                <Shield size={11}/><span>پرداخت امن و رمزگذاری شده</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
