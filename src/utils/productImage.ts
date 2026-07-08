// Resolves the real product photograph for a given product id, composited
// onto a category-tinted studio backdrop (see /home/claude → generation
// pipeline notes in README). Falls back to the generative SVG placeholder
// for any product that doesn't (yet) have a real photo in
// src/assets/products/, so the catalogue never breaks if a new product is
// added to products.json before its photo is ready.

import type { Product } from '@/types'
import { getProductVisual } from './placeholderImage'

// Vite statically resolves this glob at build time into a map of
// "/src/assets/products/<id>.jpg" -> final hashed asset URL.
const REAL_PHOTOS = import.meta.glob('/src/assets/products/*.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const PHOTO_BY_ID: Record<string, string> = {}
for (const path in REAL_PHOTOS) {
  const id = path.split('/').pop()?.replace('.jpg', '')
  if (id) PHOTO_BY_ID[id] = REAL_PHOTOS[path]
}

export function getProductPhoto(product: Pick<Product, 'id' | 'line' | 'category'>): string {
  return PHOTO_BY_ID[product.id] ?? getProductVisual(product)
}

/** True when a real (non-generated) photo exists for this product. */
export function hasRealPhoto(id: string): boolean {
  return id in PHOTO_BY_ID
}
