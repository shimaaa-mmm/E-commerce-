'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Phone, Mail, MapPin, Send, Clock, Check } from 'lucide-react'

const schema = z.object({
  name: z.string().min(2,'نام حداقل ۲ کاراکتر'),
  email: z.string().email('ایمیل معتبر'),
  subject: z.string().min(3,'موضوع را وارد کنید'),
  message: z.string().min(10,'پیام حداقل ۱۰ کاراکتر'),
})
type Form = z.infer<typeof schema>

const info = [
  { icon:Phone, label:'تلفن', value:'۰۲۱-۸۸۱۲۳۴۵۶', sub:'شنبه تا پنج‌شنبه ۹–۱۸' },
  { icon:Mail, label:'ایمیل', value:'info@velour.ir', sub:'پاسخ در کمتر از ۲۴ ساعت' },
  { icon:MapPin, label:'آدرس', value:'تهران، ولیعصر، پلاک ۱۲', sub:'دفتر مرکزی' },
  { icon:Clock, label:'ساعت کاری', value:'۹ تا ۱۸', sub:'شنبه تا پنج‌شنبه' },
]

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const { register, handleSubmit, formState:{ errors, isSubmitting } } = useForm<Form>({ resolver: zodResolver(schema) })

  const onSubmit = async () => {
    await new Promise(r => setTimeout(r,1200))
    setSent(true)
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-rose-950/30 to-transparent py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-rose-400 bg-rose-500/10 border border-rose-500/20 px-4 py-1.5 rounded-full mb-5">تماس با ما</span>
            <h1 className="text-3xl md:text-4xl font-black text-white mb-3">چطور می‌تونیم کمک کنیم؟</h1>
            <p className="text-white/35 text-sm">تیم پشتیبانی ما آماده پاسخگویی است</p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Info Cards */}
          <div className="space-y-4">
            {info.map(({ icon:Icon, label, value, sub }, i) => (
              <motion.div key={label} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:i*0.1}}
                className="glass rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={20} className="text-rose-400"/>
                </div>
                <div>
                  <p className="text-xs text-white/35 mb-0.5">{label}</p>
                  <p className="font-bold text-white text-sm">{value}</p>
                  <p className="text-xs text-white/30 mt-0.5">{sub}</p>
                </div>
              </motion.div>
            ))}

            {/* Social */}
            <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:0.4}} className="glass rounded-2xl p-5">
              <p className="text-xs text-white/35 mb-3">شبکه‌های اجتماعی</p>
              <div className="flex gap-3">
                {[{ l:'اینستاگرام', e:'📸', h:'https://instagram.com' },{ l:'تلگرام', e:'📱', h:'https://t.me' }].map(({ l,e,h }) => (
                  <a key={l} href={h} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl text-xs text-white/60 hover:text-white transition-colors">
                    <span>{e}</span><span>{l}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} transition={{delay:0.15}}>
            <div className="glass rounded-2xl p-7">
              {sent ? (
                <motion.div initial={{scale:0.8,opacity:0}} animate={{scale:1,opacity:1}} className="text-center py-10">
                  <motion.div animate={{scale:[0,1.2,1]}} transition={{duration:0.5}}
                    className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <Check size={28} className="text-green-400"/>
                  </motion.div>
                  <h3 className="text-white font-bold text-lg mb-2">پیام ارسال شد!</h3>
                  <p className="text-white/40 text-sm">در اسرع وقت با شما تماس می‌گیریم.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <h2 className="text-lg font-bold text-white mb-2">ارسال پیام</h2>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-white/40 mb-1.5">نام</label>
                      <input {...register('name')} placeholder="نام شما" className={`input-field ${errors.name?'error':''}`}/>
                      {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs text-white/40 mb-1.5">ایمیل</label>
                      <input {...register('email')} type="email" placeholder="ایمیل" className={`input-field ${errors.email?'error':''}`}/>
                      {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5">موضوع</label>
                    <input {...register('subject')} placeholder="موضوع پیام" className={`input-field ${errors.subject?'error':''}`}/>
                    {errors.subject && <p className="text-red-400 text-xs mt-1">{errors.subject.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-white/40 mb-1.5">پیام</label>
                    <textarea {...register('message')} rows={4} placeholder="پیام خود را بنویسید..." className={`input-field resize-none ${errors.message?'error':''}`}/>
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                  </div>
                  <motion.button type="submit" disabled={isSubmitting} whileTap={{scale:0.97}}
                    className="btn-primary w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-60">
                    {isSubmitting
                      ? <motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:0.8,ease:'linear'}} className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"/>
                      : <><Send size={14}/><span>ارسال پیام</span></>
                    }
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
