'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowLeft, Check } from 'lucide-react'

const schema = z.object({
  name: z.string().min(2, 'نام حداقل ۲ کاراکتر'),
  phone: z.string().min(11,'شماره موبایل ۱۱ رقم').max(11),
  email: z.string().email('ایمیل معتبر وارد کنید'),
  password: z.string().min(8, 'رمز عبور حداقل ۸ کاراکتر'),
  confirm: z.string(),
  terms: z.boolean().refine(v=>v===true,'قوانین را بپذیرید'),
}).refine(d=>d.password===d.confirm,{message:'رمزها یکسان نیستند',path:['confirm']})
type Form = z.infer<typeof schema>

const steps = ['اطلاعات شخصی','رمز عبور','تأیید']

export default function RegisterPage() {
  const [step, setStep] = useState(0)
  const [showPass, setShowPass] = useState(false)
  const [done, setDone] = useState(false)
  const { register, handleSubmit, trigger, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) })

  const nextStep = async () => {
    const fields: (keyof Form)[][] = [['name','phone','email'],['password','confirm'],['terms']]
    const valid = await trigger(fields[step])
    if (valid) setStep(s => s + 1)
  }

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r, 1400))
    setDone(true)
    setTimeout(() => { window.location.href = '/login' }, 2000)
  }

  if (done) return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} className="text-center">
        <motion.div animate={{scale:[0,1.2,1]}} transition={{duration:0.6}} className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
          <Check size={40} className="text-green-400"/>
        </motion.div>
        <h2 className="text-2xl font-black text-white mb-2">ثبت‌نام موفق! 🎉</h2>
        <p className="text-white/40 text-sm">در حال انتقال به صفحه ورود...</p>
      </motion.div>
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-rose-600/10 blur-3xl animate-float pointer-events-none"/>

      <motion.div initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-5">
            <div className="logo-mark"><span className="text-white font-black text-lg">V</span></div>
            <span className="text-xl font-black text-white">ولور</span>
          </Link>
          <h1 className="text-2xl font-black text-white mb-1">عضویت در ولور</h1>
          <p className="text-white/35 text-sm">یک حساب کاربری بسازید</p>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-1 mb-7">
          {steps.map((s,i) => (
            <div key={s} className="flex items-center gap-1 flex-1">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${i < step ? 'bg-green-500 text-white' : i === step ? 'bg-rose-500 text-white' : 'bg-white/08 text-white/30'}`}>
                {i < step ? <Check size={13}/> : i+1}
              </div>
              <span className={`text-[10px] flex-1 ${i===step?'text-white/70':'text-white/25'}`}>{s}</span>
              {i < steps.length-1 && <div className={`h-px flex-1 mx-1 transition-all ${i < step ? 'bg-green-500' : 'bg-white/08'}`}/>}
            </div>
          ))}
        </div>

        <div className="auth-card p-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Step 0 */}
            {step === 0 && (
              <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5">نام و نام خانوادگی</label>
                  <div className="relative">
                    <User size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"/>
                    <input {...register('name')} placeholder="فاطمه احمدی" className={`input-field pr-10 ${errors.name?'error':''}`}/>
                  </div>
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5">شماره موبایل</label>
                  <div className="relative">
                    <Phone size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"/>
                    <input {...register('phone')} placeholder="09123456789" className={`input-field pr-10 ${errors.phone?'error':''}`}/>
                  </div>
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5">ایمیل</label>
                  <div className="relative">
                    <Mail size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"/>
                    <input {...register('email')} type="email" placeholder="example@email.com" className={`input-field pr-10 ${errors.email?'error':''}`}/>
                  </div>
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </motion.div>
            )}

            {/* Step 1 */}
            {step === 1 && (
              <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5">رمز عبور</label>
                  <div className="relative">
                    <Lock size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"/>
                    <input {...register('password')} type={showPass?'text':'password'} placeholder="حداقل ۸ کاراکتر" className={`input-field pr-10 pl-10 ${errors.password?'error':''}`}/>
                    <button type="button" onClick={()=>setShowPass(s=>!s)} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors">
                      {showPass?<EyeOff size={14}/>:<Eye size={14}/>}
                    </button>
                  </div>
                  {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/50 mb-1.5">تکرار رمز عبور</label>
                  <div className="relative">
                    <Lock size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"/>
                    <input {...register('confirm')} type="password" placeholder="••••••••" className={`input-field pr-10 ${errors.confirm?'error':''}`}/>
                  </div>
                  {errors.confirm && <p className="text-red-400 text-xs mt-1">{errors.confirm.message}</p>}
                </div>
              </motion.div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} className="space-y-4">
                <div className="glass-rose rounded-2xl p-5 text-center">
                  <div className="text-3xl mb-2">🎉</div>
                  <p className="text-white font-bold mb-1">تقریباً تمام شد!</p>
                  <p className="text-white/40 text-xs">قوانین را بخوانید و ثبت‌نام کنید</p>
                </div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input {...register('terms')} type="checkbox" className="w-4 h-4 mt-0.5 accent-rose-500 rounded flex-shrink-0"/>
                  <span className="text-xs text-white/50 leading-relaxed">
                    با <button type="button" className="text-rose-400 underline">قوانین و مقررات</button> و{' '}
                    <button type="button" className="text-rose-400 underline">حریم خصوصی</button> ولور موافقم
                  </span>
                </label>
                {errors.terms && <p className="text-red-400 text-xs">{errors.terms.message}</p>}
              </motion.div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 pt-1">
              {step > 0 && (
                <button type="button" onClick={()=>setStep(s=>s-1)} className="btn-ghost px-5 py-3 rounded-2xl text-sm font-medium flex-shrink-0">
                  قبلی
                </button>
              )}
              {step < 2
                ? <button type="button" onClick={nextStep} className="btn-primary flex-1 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
                    <span>مرحله بعد</span><ArrowLeft size={14}/>
                  </button>
                : <motion.button type="submit" disabled={isSubmitting} whileTap={{scale:0.97}}
                    className="btn-primary flex-1 py-3 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                    {isSubmitting
                      ? <motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:0.8,ease:'linear'}} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"/>
                      : <><span>ثبت‌نام</span><Check size={14}/></>
                    }
                  </motion.button>
              }
            </div>
          </form>
        </div>

        <p className="text-center text-sm text-white/30 mt-5">
          حساب دارید؟{' '}
          <Link href="/login" className="text-rose-400 hover:text-rose-300 font-semibold transition-colors">وارد شوید</Link>
        </p>
      </motion.div>
    </div>
  )
}
