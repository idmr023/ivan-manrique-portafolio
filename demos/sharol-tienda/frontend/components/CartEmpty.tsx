'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function CartEmpty() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border border-black/10 rounded-3xl p-16 text-center space-y-6 shadow-sm"
    >
      <ShoppingBag className="w-16 h-16 mx-auto text-black/20 stroke-[1]" />
      <h2 className="font-serif text-2xl font-bold text-black">Tu carrito está vacío</h2>
      <p className="text-black/60 text-sm max-w-md mx-auto">
        Explora nuestra colección exclusiva de joyas, carteras y moda para encontrar tu
        próxima pieza favorita.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-black hover:bg-black/80 text-white uppercase tracking-[0.2em] text-xs font-semibold shadow-sm transition active:scale-95"
      >
        <span>Explorar Colección</span>
        <ArrowRight className="w-5 h-5 stroke-[1.5]" />
      </Link>
    </motion.div>
  )
}