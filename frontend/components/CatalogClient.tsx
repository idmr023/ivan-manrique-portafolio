'use client'

import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Heart, Loader2 } from 'lucide-react'
import { ProductCard, type CatalogProduct } from '@frontend/components/ProductCard'
import { useWishlist } from '@frontend/context/WishlistContext'
import { useAuth } from '@frontend/context/AuthContext'
import { AccountModal } from '@frontend/components/AccountModal'
import { formatPrice } from '@frontend/lib/utils'

type SortOption = 'recent' | 'price_asc' | 'price_desc'

export function CatalogClient({
  products,
  categories,
  initialQuery,
  initialWishlistOnly,
}: {
  products: CatalogProduct[]
  categories: { id: string; name: string }[]
  initialQuery: string
  initialWishlistOnly: boolean
}) {
  const [query, setQuery] = useState(initialQuery)
  const [category, setCategory] = useState<string>('all')
  const [sort, setSort] = useState<SortOption>('recent')
  const [maxPrice, setMaxPrice] = useState<number>(0)
  const [wishlistOnly, setWishlistOnly] = useState(initialWishlistOnly)
  const [accountOpen, setAccountOpen] = useState(false)
  const { user, loading: authLoading } = useAuth()
  const { ids, isFavorite, loading: wishlistLoading } = useWishlist()

  const priceCap = useMemo(
    () => Math.max(...products.map((product) => product.price), 0),
    [products]
  )
  const effectiveMax = maxPrice > 0 ? maxPrice : priceCap

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = products.filter((product) => {
      if (category !== 'all' && product.category.name !== category) return false
      if (product.price > effectiveMax) return false
      if (q) {
        const haystack = `${product.name} ${product.description} ${product.category.name}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      if (wishlistOnly && !isFavorite(product.id)) return false
      return true
    })

    switch (sort) {
      case 'price_asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      default:
        break
    }
    return list
  }, [products, category, effectiveMax, query, wishlistOnly, isFavorite, sort])

  const toggleWishlistView = () => {
    if (!user) {
      setAccountOpen(true)
      return
    }
    setWishlistOnly((prev) => !prev)
  }

  const busy = authLoading || wishlistLoading

  return (
    <main className="min-h-screen bg-[#F9F8F6] text-black pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="border-b border-black/10 pb-6">
          <span className="text-xs uppercase tracking-[0.3em] text-black/60 font-semibold">
            Colección exclusiva
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mt-2 text-black">
            Nuestra Tienda
          </h1>
          <p className="text-sm text-black/60 mt-2">
            Joyas y accesorios seleccionados para ti, con envíos a todo el Perú.
          </p>
        </div>

        <div className="bg-white border border-black/10 rounded-3xl p-5 space-y-5 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 flex items-center gap-2 bg-[#F4F2EE] border border-black/15 rounded-xl px-4 py-2.5 focus-within:border-black transition">
              <Search className="w-4 h-4 text-black/50 stroke-[1.5] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por nombre, descripción..."
                aria-label="Buscar productos"
                className="w-full bg-transparent text-sm text-black placeholder:text-black/40 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-black/50 stroke-[1.5] shrink-0" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                aria-label="Ordenar por precio"
                className="flex-1 lg:w-auto px-3 py-2.5 rounded-xl bg-white text-black border border-black/15 focus:outline-none focus:border-black text-sm"
              >
                <option value="recent">Más recientes</option>
                <option value="price_asc">Menor precio</option>
                <option value="price_desc">Mayor precio</option>
              </select>
            </div>

            <button
              onClick={toggleWishlistView}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition ${
                wishlistOnly && user
                  ? 'bg-black border-black text-white'
                  : 'bg-white border-black/15 text-black/60 hover:border-black/40 hover:text-black'
              }`}
            >
              <Heart className={`w-4 h-4 stroke-[1.5] ${wishlistOnly && user ? 'fill-current' : ''}`} />
              {user ? `Favoritos (${ids.size})` : 'Mis favoritos'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCategory('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                category === 'all'
                  ? 'bg-black text-white border border-black'
                  : 'bg-white text-black/60 hover:border-black/40 hover:text-black border border-black/15'
              }`}
            >
              Todas
            </button>
            {categories.map((item) => (
              <button
                key={item.id}
                onClick={() => setCategory(item.name)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  category === item.name
                    ? 'bg-black text-white border border-black'
                    : 'bg-white text-black/60 hover:border-black/40 hover:text-black border border-black/15'
                  }`}
              >
                {item.name}
              </button>
            ))}

            <label className="ml-auto flex items-center gap-2 text-xs text-black/60">
              <span className="hidden sm:inline">Máx.</span>
              <input
                type="range"
                min={0}
                max={Math.ceil(priceCap)}
                step={10}
                value={effectiveMax}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Filtrar por precio máximo"
                className="accent-black w-32"
              />
              <span className="font-semibold text-black w-20 text-right">
                {formatPrice(effectiveMax)}
              </span>
            </label>
          </div>
        </div>

        {busy ? (
          <div className="flex items-center justify-center py-24 text-black/50">
            <Loader2 className="w-8 h-8 animate-spin stroke-[1.5]" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-black/10 p-16 rounded-3xl text-center space-y-3 shadow-sm">
            <Search className="w-12 h-12 mx-auto text-black/30 stroke-[1.5]" />
            <h2 className="font-serif text-2xl font-bold text-black">Sin resultados</h2>
            <p className="text-sm text-black/60">
              {wishlistOnly && user
                ? 'Aún no tienes favoritos guardados. Toca el corazón de un producto para guardarlo.'
                : 'Prueba con otros filtros o términos de búsqueda.'}
            </p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        )}
      </div>

      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
    </main>
  )
}
