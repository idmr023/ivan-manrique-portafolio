'use client'

import React, { useState, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ShoppingBag, Settings2, User, Search, Heart } from 'lucide-react'
import { useCart } from '@frontend/context/CartContext'
import { useAuth } from '@frontend/context/AuthContext'
import { useWishlist } from '@frontend/context/WishlistContext'
import { AccountModal } from './AccountModal'

function MagneticElement({
  children,
  strength = 10,
  className,
}: {
  children: React.ReactNode
  strength?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    x.set((offsetX / rect.width) * strength)
    y.set((offsetY / rect.height) * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MagneticNavbar() {
  const { totalItems, setIsCartOpen } = useCart()
  const { isAdmin, user } = useAuth()
  const { count: wishlistCount } = useWishlist()
  const [accountOpen, setAccountOpen] = useState(false)
  const [search, setSearch] = useState('')
  const router = useRouter()

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const q = search.trim()
    router.push(q ? `/tienda?q=${encodeURIComponent(q)}` : '/tienda')
    setSearch('')
  }

  const openWishlist = () => {
    if (user) {
      router.push('/tienda?wishlist=1')
    } else {
      setAccountOpen(true)
    }
  }

  const iconClasses =
    'relative p-3 text-black hover:text-black/70 hover:bg-black/5 transition'

  return (
    <>
      {/* ANNOUNCEMENT TOP BAR */}
      <div className="fixed top-0 inset-x-0 z-50 bg-black text-white text-[10px] uppercase tracking-[0.3em] h-9 flex items-center justify-center font-light pointer-events-none">
        <span className="pointer-events-auto">
          Envíos a todo el Perú · WhatsApp{' '}
          <a href="https://wa.me/51916663318" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">
            916 663 318
          </a>
        </span>
      </div>

      {/* DESKTOP HEADER */}
      <header className="fixed top-9 inset-x-6 max-w-7xl mx-auto z-50 flex items-center justify-between pointer-events-none">
        <MagneticElement strength={6}>
          <Link href="/" className="pointer-events-auto flex items-center gap-3 group">
            <div className="w-10 h-10 overflow-hidden border border-black/20 shadow-sm">
              <img src="/logo.jpeg" alt="Sharol Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="font-serif text-xl font-normal tracking-[0.2em] text-black group-hover:opacity-70 transition block">
                SHAROL
              </span>
              <span className="text-[8px] tracking-[0.25em] text-black/60 uppercase block -mt-1 font-semibold">
                Quiet Luxury
              </span>
            </div>
          </Link>
        </MagneticElement>

        <form
          onSubmit={submitSearch}
          className="hidden md:flex pointer-events-auto flex-1 max-w-md mx-4 items-center gap-2 bg-[#F4F2EE] border border-black/15 px-4 py-2 focus-within:border-black transition"
        >
          <Search className="w-4 h-4 text-black/60 shrink-0 stroke-[1.5]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar joyas, aretes, carteras..."
            aria-label="Buscar productos"
            className="w-full bg-transparent text-sm text-black placeholder:text-black/40 focus:outline-none"
          />
        </form>

        <div className="pointer-events-auto flex items-center gap-2 bg-[#F4F2EE]/90 backdrop-blur-md border border-black/10 px-2 py-1 shadow-sm">
          {isAdmin && (
            <MagneticElement strength={8}>
              <Link href="/admin" aria-label="Administración" className={iconClasses}>
                <Settings2 className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </MagneticElement>
          )}

          <MagneticElement strength={8}>
            <button
              onClick={openWishlist}
              aria-label="Mis favoritos"
              title={user ? 'Mis favoritos' : 'Inicia sesión para guardar favoritos'}
              className={iconClasses}
            >
              <Heart className="w-4 h-4 stroke-[1.5]" />
              <AnimatedBadge count={user ? wishlistCount : 0} />
            </button>
          </MagneticElement>

          <MagneticElement strength={8}>
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Abrir carrito"
              className={iconClasses}
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
              <AnimatedBadge count={totalItems} />
            </button>
          </MagneticElement>

          <MagneticElement strength={8}>
            <button
              onClick={() => setAccountOpen(true)}
              aria-label="Mi cuenta"
              title={user ? `Hola, ${user.name.split(' ')[0]}` : 'Ingresar o crear cuenta'}
              className={iconClasses}
            >
              <User className="w-4 h-4 stroke-[1.5]" />
              {user && (
                <span className="absolute bottom-1 right-1 w-2 h-2 bg-black border border-white" />
              )}
            </button>
          </MagneticElement>
        </div>
      </header>

      {/* MOBILE HEADER */}
      <header className="md:hidden fixed top-9 inset-x-0 z-40 px-4 h-16 flex items-center justify-between pointer-events-none bg-[#F9F8F6]/90 backdrop-blur-md border-b border-black/10">
        <Link href="/" className="pointer-events-auto flex items-center gap-2">
          <div className="w-8 h-8 overflow-hidden border border-black/20">
            <img src="/logo.jpeg" alt="Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-serif text-base font-normal tracking-[0.2em] text-black">SHAROL</span>
        </Link>

        <div className="pointer-events-auto flex items-center gap-1">
          {isAdmin && (
            <Link href="/admin" aria-label="Administración" className="p-2.5 text-black hover:bg-black/5 transition">
              <Settings2 className="w-4 h-4 stroke-[1.5]" />
            </Link>
          )}

          <Link
            href="/tienda"
            aria-label="Buscar productos"
            className="p-2.5 text-black hover:bg-black/5 transition"
          >
            <Search className="w-4 h-4 stroke-[1.5]" />
          </Link>

          <button
            onClick={openWishlist}
            aria-label="Mis favoritos"
            className="relative p-2.5 text-black hover:bg-black/5 transition"
          >
            <Heart className="w-4 h-4 stroke-[1.5]" />
            <AnimatedBadge count={user ? wishlistCount : 0} />
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Abrir carrito"
            className="relative p-2.5 text-black hover:bg-black/5 transition"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <AnimatedBadge count={totalItems} />
          </button>

          <button
            onClick={() => setAccountOpen(true)}
            aria-label="Mi cuenta"
            className="relative p-2.5 text-black hover:bg-black/5 transition"
          >
            <User className="w-4 h-4 stroke-[1.5]" />
            {user && (
              <span className="absolute bottom-1 right-1 w-2 h-2 bg-emerald-600 border border-white" />
            )}
          </button>
        </div>
      </header>

      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
    </>
  )
}

function AnimatedBadge({ count }: { count: number }) {
  return (
    <motion.span
      key={count}
      initial={{ scale: 0 }}
      animate={{ scale: count > 0 ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
      className="absolute top-1 right-1 bg-black text-white font-bold text-[9px] w-3.5 h-3.5 flex items-center justify-center pointer-events-none"
    >
      {count}
    </motion.span>
  )
}
