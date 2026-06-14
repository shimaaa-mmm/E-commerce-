'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/data'
import { User, Mail, Phone, MapPin, CreditCard, Lock, Check, ChevronLeft, ChevronRight, Truck, Shield, Gift } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

const schema = z.object({
  firstName: z.string().min(2,'نام حداقل ۲ کاراکتر'),
  lastName: z.string().min(2,'نام خانوادگی حداقل ۲ کاراکتر'),
  email: z.string().email('ایمیل معتبر'),
  phone: z.string().min(11,'موبایل ۱۱ رقم').max(11),
  address: z.string().min(10,'آدرس کامل وارد کنید'),
  city: z.string().min(2,'شهر'),
  state: z.string().min(2,'استان'),
  zipCode: z.string().min(10,'کد پستی ۱۰ رقم').max(10),
  cardNumber: z.string().min(16,'شماره کارت ۱۶ رقم').max(19),
  cardName: z.string().min(3,'نام صاحب کارت'),
  expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/,'فرمت: MM/YY'),
  cvv: z.string().min(3,'CVV').max(4),
})
type Form = z.infer<typeof schema>

type Step = 0|1|2|3

const STEPS = [
  { label:'اطلاعات ارسال', icon:MapPin },
  { label:'پرداخت', icon:CreditCard },
  { label:'بررسی', icon:Shield },
]

function Field({ label, icon:Icon, error, ...props }: { label:string; icon:React.ElementType; error?:string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-xs font-semibold text-white/40 mb-1.5">{label}</label>
      <div className="relative">
        <Icon size={13} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none"/>
        <input {...props} className={`input-field pr-10 ${error?'error':''}`}/>
      </div>
      {error && <motion.p initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}} className="text-red-400 text-xs mt-1">{error}</motion.p>}
    </div>
  )
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const [step, setStep] = useState<Step>(0)
  const discount = Math.round(totalPrice * 0.05)
  const final = totalPrice - discount

  const { register, handleSubmit, trigger, getValues, formState:{ errors } } = useForm<Form>({ resolver: zodResolver(schema) })

  const goNext = async () => {
    const fieldGroups: (keyof Form)[][] = [
      ['firstName','lastName','email','phone','address','city','state','zipCode'],
      ['cardNumber','cardName','expiryDate','cvv'],
    ]
    if (step < 2) {
      const valid = await trigger(fieldGroups[step])
      if (valid) setStep(s => (s+1) as Step)
    }
  }

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r, 1000))
    clearCart()
    setStep(3)
  }

  if (step === 3) return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div initial={{scale:0.7,opacity:0}} animate={{scale:1,opacity:1}} transition={{type:'spring',damping:12}}
        className="glass rounded-3xl p-10 max-w-md w-full text-center">
        <motion.div initial={{scale:0}} animate={{scale:1}} transition={{delay:0.2,type:'spring',damping:10}}
          className="w-24 h-24 rounded-full bg-green-500/15 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
          <Check size={40} className="text-green-400"/>
        </motion.div>
        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.4}}>
          <h2 className="text-2xl font-black text-white mb-2">سفارش ثبت شد! 🎉</h2>
          <p className="text-white/40 text-sm mb-2">سفارش شما با موفقیت ثبت گردید.</p>
          <p className="text-white/25 text-xs mb-8">کد رهگیری: <span className="text-rose-400 font-mono font-bold">VL-{Math.random().toString(36).slice(2,8).toUpperCase()}</span></p>
          <div className="glass rounded-2xl p-4 mb-6 text-right space-y-2">
            <div className="flex justify-between text-sm"><span className="text-white/40">مبلغ پرداختی</span><span className="text-green-400 font-bold">{formatPrice(final)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-white/40">زمان تحویل</span><span className="text-white">۳ تا ۵ روز کاری</span></div>
          </div>
          <Link href="/products" className="btn-primary w-full py-3.5 rounded-2xl font-bold text-sm block text-center">ادامه خرید</Link>
        </motion.div>
      </motion.div>
    </div>
  )

  if (items.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <p className="text-white/40 mb-4">سبد خرید خالی است.</p>
      <Link href="/products" className="btn-primary px-6 py-3 rounded-2xl font-bold text-sm">بازگشت به فروشگاه</Link>
    </div>
  )

  const v = getValues()

  return (
    <div className="min-h-screen pt-6 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center mb-10">
          <h1 className="text-2xl md:text-3xl font-black gradient-text mb-1">تکمیل خرید</h1>
          <p className="text-white/35 text-sm">اطلاعات خود را وارد کنید</p>
        </motion.div>

        {/* Steps */}
        <div className="flex items-center justify-center mb-10">
          {STEPS.map(({ label, icon:Icon }, i) => (
            <div key={label} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${i < step?'border-green-500 bg-green-500/15':i===step?'border-rose-500 bg-rose-500/15':'border-white/10 bg-white/04'}`}>
                  {i < step ? <Check size={15} className="text-green-400"/> : <Icon size={15} className={i===step?'text-rose-400':'text-white/25'}/>}
                </div>
                <span className={`text-[10px] font-medium whitespace-nowrap ${i===step?'text-white':i<step?'text-green-400':'text-white/25'}`}>{label}</span>
              </div>
              {i < STEPS.length-1 && <div className={`w-14 sm:w-20 h-px mx-2 mb-5 transition-all ${i<step?'bg-green-500':'bg-white/08'}`}/>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)}>
              <AnimatePresence mode="wait">
                {/* Step 0: Shipping */}
                {step === 0 && (
                  <motion.div key="s0" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}}
                    className="glass rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2"><MapPin size={16} className="text-rose-400"/><h2 className="font-bold text-white">اطلاعات ارسال</h2></div>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="نام" icon={User} placeholder="فاطمه" error={errors.firstName?.message} {...register('firstName')}/>
                      <Field label="نام خانوادگی" icon={User} placeholder="احمدی" error={errors.lastName?.message} {...register('lastName')}/>
                    </div>
                    <Field label="ایمیل" icon={Mail} type="email" placeholder="example@email.com" error={errors.email?.message} {...register('email')}/>
                    <Field label="موبایل" icon={Phone} placeholder="09123456789" error={errors.phone?.message} {...register('phone')}/>
                    <Field label="آدرس کامل" icon={MapPin} placeholder="تهران، خیابان ولیعصر، پلاک ۱۲" error={errors.address?.message} {...register('address')}/>
                    <div className="grid grid-cols-3 gap-3">
                      <Field label="شهر" icon={MapPin} placeholder="تهران" error={errors.city?.message} {...register('city')}/>
                      <Field label="استان" icon={MapPin} placeholder="تهران" error={errors.state?.message} {...register('state')}/>
                      <Field label="کد پستی" icon={MapPin} placeholder="1234567890" error={errors.zipCode?.message} {...register('zipCode')}/>
                    </div>
                    <div className="flex items-center gap-2 glass rounded-xl p-3">
                      <Truck size={14} className="text-green-400 flex-shrink-0"/><p className="text-xs text-white/35">ارسال رایگان برای خریدهای بالای ۵۰۰ هزار تومان</p>
                    </div>
                  </motion.div>
                )}

                {/* Step 1: Payment */}
                {step === 1 && (
                  <motion.div key="s1" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}}
                    className="glass rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2"><CreditCard size={16} className="text-rose-400"/><h2 className="font-bold text-white">اطلاعات پرداخت</h2></div>
                    {/* Card Preview */}
                    <div className="relative h-36 rounded-2xl overflow-hidden p-5 flex flex-col justify-between"
                      style={{background:'linear-gradient(135deg,#9f1239 0%,#be123c 50%,#e11d48 100%)'}}>
                      <div className="flex justify-between items-start">
                        <div className="w-10 h-7 rounded bg-amber-400/70 flex items-end pb-1 px-1"><div className="w-full h-3 rounded bg-amber-300/50"/></div>
                        <span className="text-white/70 font-bold text-sm tracking-wider">VELOUR BANK</span>
                      </div>
                      <div>
                        <p className="text-white/50 text-xs font-mono tracking-[.2em] mb-1">{v.cardNumber||'•••• •••• •••• ••••'}</p>
                        <div className="flex justify-between">
                          <p className="text-white/80 text-xs font-medium">{v.cardName||'نام صاحب کارت'}</p>
                          <p className="text-white/60 text-xs">{v.expiryDate||'MM/YY'}</p>
                        </div>
                      </div>
                    </div>
                    <Field label="شماره کارت" icon={CreditCard} placeholder="1234 5678 9012 3456" error={errors.cardNumber?.message}
                      {...register('cardNumber', { onChange:e=>{ e.target.value=e.target.value.replace(/\D/g,'').replace(/(\d{4})/g,'$1 ').trim() } })}/>
                    <Field label="نام صاحب کارت" icon={User} placeholder="FATEME AHMADI" error={errors.cardName?.message} {...register('cardName')}/>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label="تاریخ انقضا" icon={CreditCard} placeholder="MM/YY" error={errors.expiryDate?.message} {...register('expiryDate')}/>
                      <Field label="CVV2" icon={Lock} type="password" placeholder="123" maxLength={4} error={errors.cvv?.message} {...register('cvv')}/>
                    </div>
                    <div className="flex items-center gap-2 glass rounded-xl p-3"><Shield size={14} className="text-green-400 flex-shrink-0"/><p className="text-xs text-white/35">اطلاعات با رمزنگاری ۲۵۶ بیت محافظت می‌شود</p></div>
                  </motion.div>
                )}

                {/* Step 2: Review */}
                {step === 2 && (
                  <motion.div key="s2" initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}}
                    className="glass rounded-2xl p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2"><Shield size={16} className="text-rose-400"/><h2 className="font-bold text-white">بررسی نهایی</h2></div>
                    <div className="glass rounded-xl p-4">
                      <p className="text-[10px] text-white/30 mb-2 font-semibold uppercase tracking-widest">آدرس ارسال</p>
                      <p className="text-sm text-white font-semibold">{v.firstName} {v.lastName}</p>
                      <p className="text-xs text-white/40 mt-0.5">{v.address}، {v.city}، {v.state}</p>
                      <p className="text-xs text-white/40">{v.email} | {v.phone}</p>
                    </div>
                    <div className="glass rounded-xl p-4">
                      <p className="text-[10px] text-white/30 mb-2 font-semibold uppercase tracking-widest">روش پرداخت</p>
                      <p className="text-sm text-white">کارت •••• {v.cardNumber?.slice(-4)}</p>
                      <p className="text-xs text-white/40 mt-0.5">{v.cardName}</p>
                    </div>
                    <div className="space-y-2">
                      {items.map(item => (
                        <div key={`${item.product.id}-${item.selectedColor.name}`} className="flex gap-3 glass rounded-xl p-3">
                          <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                            <Image src={item.selectedColor.image||item.product.image} alt={item.product.name} fill className="object-cover"/>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs text-white font-medium line-clamp-1">{item.product.name}</p>
                            <p className="text-[10px] text-white/30 mt-0.5">{item.selectedColor.name} • {item.selectedSize} • تعداد: {item.quantity}</p>
                          </div>
                          <p className="text-xs text-rose-400 font-bold whitespace-nowrap">{formatPrice(item.product.price*item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Buttons */}
              <div className="flex gap-3 mt-5">
                {step > 0 && (
                  <button type="button" onClick={()=>setStep(s=>(s-1) as Step)}
                    className="flex items-center gap-2 btn-ghost px-5 py-3.5 rounded-2xl text-sm font-medium flex-shrink-0">
                    <ChevronRight size={15}/> قبلی
                  </button>
                )}
                {step < 2
                  ? <button type="button" onClick={goNext} className="flex-1 btn-primary py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
                      <span>مرحله بعد</span><ChevronLeft size={15}/>
                    </button>
                  : <motion.button type="submit" whileTap={{scale:0.97}} className="flex-1 btn-primary py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
                      <Lock size={14}/> <span>پرداخت نهایی</span>
                    </motion.button>
                }
              </div>
            </form>
          </div>

          {/* Summary */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.2}}>
            <div className="glass rounded-2xl p-5 sticky top-24 space-y-4">
              <h3 className="font-bold text-white">سفارش شما</h3>
              <div className="space-y-2 max-h-44 overflow-y-auto">
                {items.map(item => (
                  <div key={item.product.id} className="flex items-center gap-2.5">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={item.selectedColor.image||item.product.image} alt={item.product.name} fill className="object-cover"/>
                    </div>
                    <p className="text-xs text-white/60 flex-1 line-clamp-1">{item.product.name}</p>
                    <p className="text-xs text-white/40 flex-shrink-0">×{item.quantity}</p>
                  </div>
                ))}
              </div>
              <div className="h-px bg-white/06"/>
              <div className="space-y-2">
                <div className="flex justify-between text-xs"><span className="text-white/40">جمع</span><span className="text-white/70">{formatPrice(totalPrice)}</span></div>
                <div className="flex justify-between text-xs"><span className="text-white/40">تخفیف (۵٪)</span><span className="text-green-400">- {formatPrice(discount)}</span></div>
                <div className="flex justify-between text-xs"><span className="text-white/40">ارسال</span><span className="text-green-400">رایگان</span></div>
                <div className="h-px bg-white/06"/>
                <div className="flex justify-between font-bold"><span className="text-white text-sm">مبلغ نهایی</span><span className="gradient-text">{formatPrice(final)}</span></div>
              </div>
              <div className="space-y-1.5 pt-1">
                {[{e:'🔒',t:'پرداخت امن'},{e:'🚚',t:'ارسال رایگان'},{e:'↩️',t:'۷ روز مرجوعی'}].map(({e,t})=>(
                  <div key={t} className="flex items-center gap-2 text-xs text-white/25"><span>{e}</span><span>{t}</span></div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
