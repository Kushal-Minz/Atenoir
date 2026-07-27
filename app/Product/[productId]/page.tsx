import { products } from "@/lib/data/products"
import ProductDetailClient from "./ProductDetailClient"

const legacyProductIds = [
  "classic-black-tee",
  "branded-black-tee",
  "champagne-short-sleeve",
  "vibrant-yellow-button-up",
  "crisp-white-tee",
  "white-logo-tee",
  "yellow-long-sleeve",
  "sunny-yellow-tee",
]

// Generate static params for build (server component)
export function generateStaticParams() {
  const routeIds = [...new Set([...products.map((product) => product.id), ...legacyProductIds])]

  return routeIds.map((productId) => ({
    productId,
  }))
}

// Server component that renders client component
export default function ProductPage() {
    return <ProductDetailClient />
}