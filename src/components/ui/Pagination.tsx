'use client'
import { motion } from 'framer-motion'
import { ChevronRight, ChevronLeft } from 'lucide-react'

interface Props { currentPage: number; totalPages: number; onPageChange: (p: number) => void }

export default function Pagination({ currentPage, totalPages, onPageChange }: Props) {
  if (totalPages <= 1) return null
  const pages: (number | '...')[] = []
  if (totalPages <= 7) { for (let i = 1; i <= totalPages; i++) pages.push(i) }
  else {
    pages.push(1)
    if (currentPage > 3) pages.push('...')
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) pages.push(i)
    if (currentPage < totalPages - 2) pages.push('...')
    pages.push(totalPages)
  }
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-1.5 mt-10">
      <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="page-btn disabled:opacity-30 disabled:cursor-not-allowed">
        <ChevronRight size={13}/>
      </button>
      {pages.map((p, i) => p === '...'
        ? <span key={`d${i}`} className="text-white/25 px-1 text-sm">…</span>
        : <motion.button key={p} whileTap={{ scale: 0.88 }} onClick={() => onPageChange(p as number)} className={`page-btn ${currentPage === p ? 'active' : ''}`}>{p}</motion.button>
      )}
      <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="page-btn disabled:opacity-30 disabled:cursor-not-allowed">
        <ChevronLeft size={13}/>
      </button>
    </motion.div>
  )
}
