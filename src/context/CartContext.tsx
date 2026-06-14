'use client'
import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react'

export interface ColorOption { name: string; hex: string; image: string }
export interface Product {
  id: number; name: string; price: number; originalPrice?: number
  category: string; brand: string; rating: number; reviewCount: number
  image: string; images: string[]; description: string; tags: string[]
  stock: number; isNew?: boolean; isFeatured?: boolean; discount?: number
  colors: ColorOption[]; sizes: string[]; material?: string
}
export interface CartItem {
  product: Product; quantity: number
  selectedColor: ColorOption; selectedSize: string
}
interface CartState { items: CartItem[]; isOpen: boolean }
type Action =
  | { type: 'ADD'; product: Product; quantity: number; color: ColorOption; size: string }
  | { type: 'REMOVE'; id: number; color: string; size: string }
  | { type: 'UPDATE'; id: number; color: string; size: string; quantity: number }
  | { type: 'CLEAR' }
  | { type: 'SET_OPEN'; open: boolean }

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case 'ADD': {
      const key = `${action.product.id}-${action.color.name}-${action.size}`
      const idx = state.items.findIndex(i => `${i.product.id}-${i.selectedColor.name}-${i.selectedSize}` === key)
      if (idx >= 0) {
        const items = [...state.items]
        items[idx] = { ...items[idx], quantity: items[idx].quantity + action.quantity }
        return { ...state, items }
      }
      return { ...state, items: [...state.items, { product: action.product, quantity: action.quantity, selectedColor: action.color, selectedSize: action.size }] }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => !(i.product.id === action.id && i.selectedColor.name === action.color && i.selectedSize === action.size)) }
    case 'UPDATE': {
      if (action.quantity <= 0) return { ...state, items: state.items.filter(i => !(i.product.id === action.id && i.selectedColor.name === action.color && i.selectedSize === action.size)) }
      return { ...state, items: state.items.map(i => i.product.id === action.id && i.selectedColor.name === action.color && i.selectedSize === action.size ? { ...i, quantity: action.quantity } : i) }
    }
    case 'CLEAR': return { ...state, items: [] }
    case 'SET_OPEN': return { ...state, isOpen: action.open }
    default: return state
  }
}

interface CartCtx {
  items: CartItem[]; isOpen: boolean
  addItem: (p: Product, qty?: number, color?: ColorOption, size?: string) => void
  removeItem: (id: number, color: string, size: string) => void
  updateQuantity: (id: number, color: string, size: string, qty: number) => void
  clearCart: () => void
  setIsOpen: (o: boolean) => void
  totalItems: number; totalPrice: number
}

const CartContext = createContext<CartCtx | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [], isOpen: false })

  useEffect(() => {
    try {
      const s = localStorage.getItem('velour-cart')
      if (s) {
        const parsed: CartItem[] = JSON.parse(s)
        parsed.forEach(item => dispatch({ type: 'ADD', product: item.product, quantity: item.quantity, color: item.selectedColor, size: item.selectedSize }))
      }
    } catch {}
  }, [])

  useEffect(() => { localStorage.setItem('velour-cart', JSON.stringify(state.items)) }, [state.items])

  const addItem = useCallback((p: Product, qty = 1, color?: ColorOption, size?: string) => {
    dispatch({ type: 'ADD', product: p, quantity: qty, color: color ?? p.colors[0], size: size ?? p.sizes[0] })
  }, [])
  const removeItem = useCallback((id: number, color: string, size: string) => dispatch({ type: 'REMOVE', id, color, size }), [])
  const updateQuantity = useCallback((id: number, color: string, size: string, quantity: number) => dispatch({ type: 'UPDATE', id, color, size, quantity }), [])
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), [])
  const setIsOpen = useCallback((open: boolean) => dispatch({ type: 'SET_OPEN', open }), [])
  const totalItems = state.items.reduce((s, i) => s + i.quantity, 0)
  const totalPrice = state.items.reduce((s, i) => s + i.product.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ items: state.items, isOpen: state.isOpen, addItem, removeItem, updateQuantity, clearCart, setIsOpen, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
