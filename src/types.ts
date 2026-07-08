// Shared TypeScript types for the MyWorld Products catalogue.

export type LocalizedText = {
  fr: string
  en: string
  ar: string
}

export type Region = 'international' | 'iraq' | 'egypt'

export type CategoryId = 'skincare' | 'haircare' | 'wellness' | 'fragrance'

export interface Category {
  id: CategoryId
  key: string
  icon: string
  color: 'gold' | 'teal' | 'navy'
}

export interface Product {
  id: string
  sku: string
  line: string
  category: CategoryId
  popular: boolean
  kit?: boolean
  regions: Region[]
  name: LocalizedText
  tagline: LocalizedText
  description: LocalizedText
}

export interface CatalogData {
  categories: Category[]
  products: Product[]
}
