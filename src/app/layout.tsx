import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import { WishlistProvider } from '@/context/WishlistContext'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CartSidebar from '@/components/cart/CartSidebar'
import FloatingSocial from '@/components/layout/FloatingSocial'

export const metadata: Metadata = {
  title: '👖 ولور | فروشگاه شلوار زنانه',
  description: 'بهترین شلوارهای زنانه از برترین برندها. جین، پارچه‌ای، ورزشی، مجلسی و کتان.',
  keywords: 'شلوار زنانه، جین زنانه، شلوار مجلسی، شلوار ورزشی، فروشگاه آنلاین',
  icons: {
    // اشاره به فایل SVG که در پوشه public ساختیم
    icon: './images/gi.png',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <WishlistProvider>
          <CartProvider>
            <Header />
            <CartSidebar />
            <FloatingSocial />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </CartProvider>
        </WishlistProvider>
      </body>
    </html>
  )
}
