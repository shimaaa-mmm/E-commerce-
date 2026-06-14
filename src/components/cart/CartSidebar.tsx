'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Minus, Plus, Trash2, ArrowLeft, Tag, Sparkles } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/data'
import Image from 'next/image'
import Link from 'next/link'

export default function CartSidebar() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice, totalItems, clearCart } = useCart()
  const discount = Math.round(totalPrice * 0.05)
  const final = totalPrice - discount

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)} className="fixed inset-0 cart-overlay z-50"/>

          <motion.aside
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed left-0 top-0 h-full w-full sm:w-[400px] glass-dark z-50 flex flex-col">

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/08">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-500/25 flex items-center justify-center">
                  <ShoppingBag size={17} className="text-rose-400"/>
                </div>
                <div>
                  <p className="font-bold text-white text-[15px]">سبد خرید</p>
                  <p className="text-[11px] text-white/40">{totalItems} محصول</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white transition-colors">
                <X size={15}/>
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center h-64 text-center">
                    <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }}
                      className="w-20 h-20 rounded-full bg-white/04 flex items-center justify-center mb-4">
                      <ShoppingBag size={30} className="text-white/20"/>
                    </motion.div>
                    <p className="text-white/50 font-medium text-sm mb-1">سبد خرید خالی است</p>
                    <p className="text-white/25 text-xs">محصولات دلخواهت رو اضافه کن!</p>
                    <button onClick={() => setIsOpen(false)} className="mt-4 btn-primary px-5 py-2 rounded-xl text-sm font-semibold">
                      ادامه خرید
                    </button>
                  </motion.div>
                ) : items.map((item, i) => (
                  <motion.div key={`${item.product.id}-${item.selectedColor.name}-${item.selectedSize}`}
                    layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="glass rounded-2xl p-3 flex gap-3">
                    <div className="relative w-[72px] h-[72px] rounded-xl overflow-hidden flex-shrink-0 bg-white/05">
                      <Image src={item.selectedColor.image || item.product.image} alt={item.product.name} fill className="object-cover"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] text-rose-400 font-medium">{item.product.brand}</p>
                      <p className="text-[13px] font-semibold text-white leading-snug line-clamp-2">{item.product.name}</p>
                      <div className="flex gap-1.5 mt-1">
                        <span className="text-[10px] text-white/40 bg-white/05 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full inline-block" style={{ background: item.selectedColor.hex }}/>
                          {item.selectedColor.name}
                        </span>
                        <span className="text-[10px] text-white/40 bg-white/05 px-2 py-0.5 rounded-full">{item.selectedSize}</span>
                      </div>
                      <p className="text-rose-400 font-bold text-[13px] mt-1">{formatPrice(item.product.price)}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex items-center glass rounded-lg overflow-hidden">
                          <button onClick={() => updateQuantity(item.product.id, item.selectedColor.name, item.selectedSize, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/08 transition-all">
                            <Minus size={11}/>
                          </button>
                          <span className="w-7 text-center text-[13px] font-bold text-white">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, item.selectedColor.name, item.selectedSize, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/08 transition-all">
                            <Plus size={11}/>
                          </button>
                        </div>
                        <button onClick={() => removeItem(item.product.id, item.selectedColor.name, item.selectedSize)}
                          className="w-7 h-7 flex items-center justify-center text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all">
                          <Trash2 size={12}/>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="px-5 py-4 border-t border-white/08 space-y-3">
                {/* Promo */}
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30"/>
                    <input type="text" placeholder="کد تخفیف" className="input-field pr-9 py-2.5 text-xs rounded-xl"/>
                  </div>
                  <button className="px-4 rounded-xl btn-outline text-xs font-semibold">اعمال</button>
                </div>
                {/* Totals */}
                <div className="space-y-2 pt-1">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-white/40">جمع ({totalItems} محصول)</span>
                    <span className="text-white/70">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-white/40">تخفیف ویژه (۵٪)</span>
                    <span className="text-green-400">- {formatPrice(discount)}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-white/40">ارسال</span>
                    <span className="text-green-400">رایگان</span>
                  </div>
                  <div className="h-px bg-white/08"/>
                  <div className="flex justify-between font-bold">
                    <span className="text-white">مبلغ نهایی</span>
                    <span className="gradient-text text-[15px]">{formatPrice(final)}</span>
                  </div>
                </div>
                <Link href="/checkout" onClick={() => setIsOpen(false)}
                  className="btn-primary w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
                  <span>تکمیل خرید</span>
                  <ArrowLeft size={15}/>
                </Link>
                <button onClick={clearCart} className="w-full py-2 text-xs text-white/30 hover:text-red-400 transition-colors">
                  پاک کردن سبد
                </button>
              </motion.div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
