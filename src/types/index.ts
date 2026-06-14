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

export interface FilterState {
  category: string[]; brand: string[]; priceRange: [number, number]
  rating: number; sortBy: 'price-asc'|'price-desc'|'rating'|'newest'|'popular'|'discount'
  search: string; size: string[]
}
