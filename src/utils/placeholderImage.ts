// Generates an elegant, deterministic SVG placeholder visual for each product.
//
// NOTE FOR OMAR — swapping in real product photography:
// Drop real photos into `src/assets/products/<product-id>.jpg` and replace
// calls to `getProductVisual(product)` with a static import / <img src>.
// Keeping this generator here means the catalogue never ships broken image
// links while real photography is being prepared per product/region.

import type { Product, CategoryId } from '@/types'

const CATEGORY_GRADIENTS: Record<CategoryId, [string, string]> = {
  skincare: ['#C9A24B', '#8C6A28'],
  haircare: ['#2E9C8B', '#15594F'],
  wellness: ['#1B3A6B', '#0A1730'],
  fragrance: ['#D4AF62', '#1F7A6C'],
}

function initialsFromLine(line: string): string {
  return line.slice(0, 3).toUpperCase()
}

// Simple deterministic hash so the same product always renders the same
// decorative pattern (stable across re-renders and SSR-less builds).
function hash(str: string): number {
  let h = 0
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

export function getProductVisual(product: Pick<Product, 'id' | 'line' | 'category'>): string {
  const [c1, c2] = CATEGORY_GRADIENTS[product.category]
  const seed = hash(product.id)
  const cx = 200 + (seed % 80) - 40
  const cy = 160 + ((seed >> 4) % 60) - 30
  const r = 70 + (seed % 30)
  const initials = initialsFromLine(product.line)

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="g-${product.id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="r-${product.id}" cx="50%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="400" fill="url(#g-${product.id})"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#r-${product.id})"/>
    <circle cx="200" cy="200" r="150" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="1"/>
    <circle cx="200" cy="200" r="115" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="1"/>
    <text x="200" y="215" font-family="Cormorant Garamond, serif" font-size="64" fill="#FFFFFF" fill-opacity="0.92" text-anchor="middle" font-style="italic">${initials}</text>
  </svg>`.trim()

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
