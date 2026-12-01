'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useCart } from '@frontend/context/CartContext'
import { useWishlist } from '@frontend/context/WishlistContext'
import { AccountModal } from '@frontend/components/AccountModal'
import { ProductQuickView } from '@frontend/components/ProductQuickView'
import { ShoppingBag, Heart, Eye } from 'lucide-react'
import { formatPrice, parseImages } from '@frontend/lib/utils'

export interface CatalogProduct {
  id: string
  name: string
  description: string
  price: number
  stock: number
  images: string
  category: { name: string }
}

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { addToCart } = useCart()
  const { isFavorite, toggle } = useWishlist()
  const [accountOpen, setAccountOpen] = useState(false)
  const [quickOpen, setQuickOpen] = useState(false)

  const favorite = isFavorite(product.id)
  const soldOut = product.stock <= 0
  const lowStock = !soldOut && product.stock <= 3
  const image = parseImages(product.images)[0] ?? '/logo.jpeg'

  const handleWishlist = async () => {
    const result = await toggle(product.id)
    if (result === 'login') setAccountOpen(true)
  }

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="group bg-[#F4F2EE] border border-black/10 overflow-hidden shadow-sm hover:border-black/30 transition flex flex-col"
      >
        <div
          className="relative aspect-[4/5] overflow-hidden bg-black/5 cursor-pointer"
          onClick={() => setQuickOpen(true)}
        >
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-300" />

          <button
            onClick={(e) => {
              e.stopPropagation()
              handleWishlist()
            }}
            aria-label={favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
            className={`absolute top-3 right-3 p-2.5 bg-white/80 backdrop-blur-sm border border-black/10 text-black transition active:scale-90 ${
              favorite ? 'bg-black text-white' : 'hover:bg-black hover:text-white'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 stroke-[1.5] ${favorite ? 'fill-current' : ''}`} />
          </button>

          <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 text-black text-[9px] uppercase tracking-[0.2em] font-semibold border border-black/10">
            {product.category.name}
          </span>

          {soldOut ? (
            <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-black text-white text-[9px] font-bold uppercase tracking-wider">
              Agotado
            </span>
          ) : lowStock ? (
            <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-black text-white text-[9px] font-bold uppercase tracking-wider">
              ¡Últimas {product.stock}!
            </span>
          ) : null}

          <div className="absolute bottom-3 right-3 p-2.5 bg-black text-white opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition duration-300">
            <Eye className="w-4 h-4 stroke-[1.5]" />
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3
              onClick={() => setQuickOpen(true)}
              className="font-serif text-base font-normal text-black group-hover:underline cursor-pointer tracking-tight"
            >
              {product.name}
            </h3>
            <p className="text-xs text-black/60 mt-1 line-clamp-2 font-light">{product.description}</p>
          </div>
          <div className="mt-4 pt-4 border-t border-black/10 flex items-center justify-between">
            <span className="text-lg font-serif font-normal text-black">
              {formatPrice(product.price)}
            </span>
            <button
              disabled={soldOut}
              onClick={() => addToCart({ id: product.id, name: product.name, price: product.price, images: image })}
              className="bg-black hover:bg-black/80 disabled:opacity-40 text-white text-xs font-semibold uppercase tracking-[0.15em] px-4 py-2.5 transition flex items-center gap-1.5 active:scale-95"
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-[1.5]" />
              <span>Agregar</span>
            </button>
          </div>
        </div>
      </motion.div>

      <ProductQuickView product={product} isOpen={quickOpen} onClose={() => setQuickOpen(false)} />
      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
    </>
  )
}
