'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'

interface WishlistContextType {
  ids: number[]
  toggle: (id: number) => void
  has: (id: number) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<number[]>([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem('velour-wishlist')
      if (stored) setIds(JSON.parse(stored))
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem('velour-wishlist', JSON.stringify(ids))
  }, [ids])

  const toggle = (id: number) =>
    setIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])

  const has = (id: number) => ids.includes(id)

  return (
    <WishlistContext.Provider value={{ ids, toggle, has }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
