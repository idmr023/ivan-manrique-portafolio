'use client'

import { forwardRef, useEffect, useRef, useState } from 'react'
import { motion, animate } from 'framer-motion'
import { ArrowRight, Heart } from 'lucide-react'
import { useCart } from '@frontend/context/CartContext'
import { useWishlist } from '@frontend/context/WishlistContext'
import { AccountModal } from '@frontend/components/AccountModal'
import { formatPrice } from '@frontend/lib/utils'
import type { Product } from '@frontend/lib/types'

interface ShowroomProps {
  products: Product[]
  activeProduct: Product | null
  onSelect: (product: Product) => void
}

function AnimatedPrice({ value }: { value: number }) {
  const [display, setDisplay] = useState(value)
  const previous = useRef(value)

  useEffect(() => {
    const controls = animate(previous.current, value, {
      duration: 0.45,
      ease: 'easeOut',
      onUpdate: (next) => setDisplay(next),
    })
    previous.current = value
    return () => controls.stop()
  }, [value])

  return <span>{formatPrice(Math.round(display * 100) / 100)}</span>
}

export const Showroom = forwardRef<HTMLDivElement, ShowroomProps>(function Showroom(
  { products, activeProduct, onSelect },
  ref
) {
  const { buyNow } = useCart()
  const { isFavorite, toggle } = useWishlist()
  const [accountOpen, setAccountOpen] = useState(false)

  const handleWishlist = async (product: Product) => {
    const result = await toggle(product.id)
    if (result === 'login') setAccountOpen(true)
  }

  return (
    <div
      ref={ref}
      className="absolute inset-0 z-20 flex flex-col justify-between p-6 sm:p-12 overflow-y-auto bg-[#F9F8F6] text-[#121212]"
    >
      {/* Main Showroom Grid */}
      <div className="max-w-7xl mx-auto w-full my-auto py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="inline-block border-b border-black pb-1">
            <span className="text-[10px] text-black font-semibold uppercase tracking-[0.3em]">
              Colección Exclusiva
            </span>
          </div>
          <motion.h2
            key={activeProduct?.id ?? 'none'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-black leading-tight"
          >
            {activeProduct ? activeProduct.name : 'Joyas, Carteras & Moda'}
          </motion.h2>
          <p className="text-black/70 text-base sm:text-lg font-light leading-relaxed">
            {activeProduct
              ? activeProduct.description
              : 'Explora nuestra selección exclusiva de piezas artesanales diseñadas para destacar con distinción y elegancia.'}
          </p>
          <div className="flex items-center gap-6 pt-4 flex-wrap">
            <span className="text-3xl font-serif font-normal text-black">
              <AnimatedPrice value={activeProduct?.price ?? products[0]?.price ?? 0} />
            </span>
            <motion.button
              whileHover={{ opacity: 0.85 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const product = activeProduct ?? products[0]
                if (product) buyNow(product)
              }}
              className="px-8 py-4 bg-black text-white text-xs uppercase tracking-[0.2em] font-semibold transition flex items-center gap-3"
            >
              <span>Comprar ahora</span>
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </motion.button>
          </div>
        </div>

        {/* Product Carousel / Showcase Grid */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 * index, ease: 'easeOut' }}
              onClick={() => onSelect(product)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onSelect(product)
              }}
              className={`group relative aspect-[4/5] bg-[#F4F2EE] cursor-pointer border transition-all duration-300 ${
                activeProduct?.id === product.id
                  ? 'border-black ring-1 ring-black'
                  : 'border-transparent hover:border-black/30'
              }`}
            >
              <img
                src={product.images}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleWishlist(product)
                }}
                aria-label={
                  isFavorite(product.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'
                }
                className={`absolute top-2.5 right-2.5 p-2 bg-white/80 backdrop-blur-sm border border-black/10 text-black transition active:scale-90 ${
                  isFavorite(product.id) ? 'bg-black text-white' : 'hover:bg-black hover:text-white'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 stroke-[1.5] ${isFavorite(product.id) ? 'fill-current' : ''}`}
                />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 flex flex-col justify-end text-white">
                <span className="text-[9px] text-white/80 uppercase tracking-[0.2em] font-semibold">
                  {product.category.name}
                </span>
                <h3 className="font-serif font-normal text-sm text-white line-clamp-1 mt-0.5">
                  {product.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
    </div>
  )
})
