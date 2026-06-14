'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from 'lucide-react'

const schema = z.object({
  email: z.string().email('ایمیل معتبر وارد کنید'),
  password: z.string().min(6, 'رمز عبور حداقل ۶ کاراکتر'),
  remember: z.boolean().optional(),
})
type Form = z.infer<typeof schema>

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false)
  const [done, setDone] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) })

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r, 1200))
    setDone(true)
    setTimeout(() => { window.location.href = '/' }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-rose-600/10 blur-3xl animate-float pointer-events-none"/>
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-purple-600/08 blur-3xl animate-float pointer-events-none" style={{animationDelay:'2s'}}/>

      <motion.div initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-5">
            <div className="logo-mark"><span className="text-white font-black text-lg">V</span></div>
            <span className="text-xl font-black text-white">ولور</span>
          </Link>
          <h1 className="text-2xl font-black text-white mb-1">خوش برگشتی!</h1>
          <p className="text-white/35 text-sm">با حساب خود وارد شوید</p>
        </div>

        <div className="auth-card p-7">
          {done ? (
            <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} className="text-center py-8">
              <motion.div animate={{scale:[1,1.2,1]}} transition={{duration:0.5}} className="text-5xl mb-4">✅</motion.div>
              <p className="text-white font-bold text-lg">ورود موفق!</p>
              <p className="text-white/40 text-sm mt-1">در حال انتقال...</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white/50 mb-1.5">ایمیل</label>
                <div className="relative">
                  <Mail size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"/>
                  <input {...register('email')} type="email" placeholder="example@email.com"
                    className={`input-field pr-10 ${errors.email?'error':''}`}/>
                </div>
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/50 mb-1.5">رمز عبور</label>
                <div className="relative">
                  <Lock size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 pointer-events-none"/>
                  <input {...register('password')} type={showPass?'text':'password'} placeholder="••••••••"
                    className={`input-field pr-10 pl-10 ${errors.password?'error':''}`}/>
                  <button type="button" onClick={()=>setShowPass(s=>!s)}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors">
                    {showPass?<EyeOff size={14}/>:<Eye size={14}/>}
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input {...register('remember')} type="checkbox" className="w-4 h-4 accent-rose-500 rounded"/>
                  <span className="text-xs text-white/40">مرا به خاطر بسپار</span>
                </label>
                <button type="button" className="text-xs text-rose-400 hover:text-rose-300 transition-colors">فراموشی رمز؟</button>
              </div>

              <motion.button type="submit" disabled={isSubmitting} whileTap={{scale:0.97}}
                className="btn-primary w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-60 mt-2">
                {isSubmitting
                  ? <motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:0.8,ease:'linear'}} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"/>
                  : <><span>ورود</span><ArrowLeft size={15}/></>
                }
              </motion.button>

              <div className="auth-divider text-xs text-white/20">یا</div>

              <button type="button" className="btn-ghost w-full py-3 rounded-2xl text-sm font-medium flex items-center justify-center gap-2">
                <span>ادامه با گوگل</span><span>🇬</span>
              </button>
            </form>
          )}
        </div>

        <p className="text-center text-sm text-white/30 mt-5">
          حساب ندارید؟{' '}
          <Link href="/register" className="text-rose-400 hover:text-rose-300 font-semibold transition-colors">ثبت‌نام کنید</Link>
        </p>
      </motion.div>
    </div>
  )
}
