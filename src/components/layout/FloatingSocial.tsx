'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Share2, Instagram, Send, Youtube, Phone, X } from 'lucide-react'

const socials = [
  { icon: Instagram, label: 'اینستاگرام', href: 'https://instagram.com', color: '#E1306C', bg: 'rgba(225,48,108,0.15)' },
  { icon: Send, label: 'تلگرام', href: 'https://t.me', color: '#2AABEE', bg: 'rgba(42,171,238,0.15)' },
  { icon: Youtube, label: 'یوتیوب', href: 'https://youtube.com', color: '#FF0000', bg: 'rgba(255,0,0,0.15)' },
  { icon: Phone, label: 'تماس', href: 'tel:02188123456', color: '#10b981', bg: 'rgba(16,185,129,0.15)' },
]

export default function FloatingSocial() {
  const [open, setOpen] = useState(false)

  return (
    <div className="floating-social">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col gap-2 mb-3">
            {socials.map(({ icon: Icon, label, href, color, bg }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                initial={{ opacity: 0, x: 20, scale: 0.7 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.7 }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 350, damping: 20 }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.9 }}
                className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg border border-white/10"
                style={{ background: bg, color }}
                title={label}
              >
                <Icon size={18}/>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen(o => !o)}
        className="floating-social-trigger animate-pulse-rose"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="شبکه‌های اجتماعی"
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} exit={{ scale: 0 }}><X size={20}/></motion.div>
            : <motion.div key="s" initial={{ rotate: 90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} exit={{ scale: 0 }}><Share2 size={20}/></motion.div>
          }
        </AnimatePresence>
      </motion.button>
    </div>
  )
}
