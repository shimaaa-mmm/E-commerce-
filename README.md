# 👖 LUXE PANTS — فروشگاه آنلاین شلوار زنانه Next.js

فروشگاه تخصصی شلوار زنانه با طراحی مدرن، تجربه خرید حرفه‌ای، فیلتر محصولات، سبد خرید و صفحه پرداخت.

## ✨ ویژگی‌ها

- 👖 **فروشگاه تخصصی شلوار زنانه**
  - شلوار جین
  - پارچه‌ای
  - بگ
  - مام استایل
  - راسته
  - مجلسی

- 🎨 **طراحی مدرن Dark & Glass**
  - رابط کاربری لوکس
  - کارت‌های محصول شیشه‌ای
  - طراحی ریسپانسیو

- 🛒 **سبد خرید هوشمند**
  - اضافه و حذف محصول
  - تغییر تعداد
  - ذخیره اطلاعات در LocalStorage
  - مدیریت با Context API

- 🎬 **انیمیشن‌های حرفه‌ای**
  - Fade
  - Slide
  - Hover Effect
  - Motion در محصولات

- 🔍 **فیلتر پیشرفته محصولات**
  - جستجو بر اساس نام
  - دسته‌بندی شلوار
  - رنگ
  - سایز
  - قیمت
  - برند

- 📄 **صفحه‌بندی محصولات**
  - Pagination
  - نمایش مرتب محصولات

- ✅ **صفحه خرید و پرداخت**
  - فرم اطلاعات مشتری
  - اعتبارسنجی با Zod
  - React Hook Form

- 📱 **کاملاً ریسپانسیو**
  - موبایل
  - تبلت
  - دسکتاپ

- 🌐 آماده Deploy روی Vercel


## 🛠 تکنولوژی‌ها

| تکنولوژی | کاربرد |
|---|---|
| Next.js 14 | ساخت فروشگاه |
| App Router | معماری صفحات |
| TypeScript | تایپ امن |
| Tailwind CSS | طراحی رابط |
| Framer Motion | انیمیشن |
| Context API | مدیریت سبد خرید |
| React Hook Form | فرم‌ها |
| Zod | اعتبارسنجی |
| Lucide React | آیکون‌ها |


## 🚀 نصب و اجرا

```bash
npm install

npm run dev

http://localhost:3000


اجرا می‌شود.

📦 Production Build

npm run build

npm start

📁 ساختار پروژه

src/
│
├── app/
│   │
│   ├── page.tsx
│   │      صفحه اصلی فروشگاه
│   │
│   ├── products/
│   │   ├── page.tsx
│   │   │      نمایش همه شلوارها
│   │   │
│   │   └── [id]/
│   │       └── page.tsx
│   │              جزئیات محصول
│   │
│   ├── cart/
│   │   └── page.tsx
│   │          سبد خرید
│   │
│   ├── checkout/
│   │   └── page.tsx
│   │          پرداخت سفارش
│   │
│   ├── login/
│   │   └── page.tsx
│   │
│   ├── register/
│   │   └── page.tsx
│   │
│   └── not-found.tsx
│          صفحه 404
│


├── components/
│
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── FloatingSocial.tsx
│
│   ├── product/
│   │   ├── ProductCard.tsx
│   │   └── ProductFilter.tsx
│
│   ├── cart/
│   │   └── CartSidebar.tsx
│
│   ├── banner/
│   │   └── PromoBanner.tsx
│
│   └── ui/
│       └── Pagination.tsx
│


├── context/

│   ├── CartContext.tsx
│   ├── AuthContext.tsx
│   └── WishlistContext.tsx


├── lib/

│   └── data.ts
│        اطلاعات شلوارها


└── types/

    └── index.ts



    👖 دسته‌بندی محصولات

    شلوار جین
شلوار بگ
شلوار پارچه‌ای
شلوار مام استایل
شلوار راسته
شلوار مجلسی

🛍 امکانات خرید
مشاهده محصول
انتخاب سایز
انتخاب رنگ
افزودن به علاقه‌مندی‌ها
افزودن به سبد خرید
ثبت سفارش