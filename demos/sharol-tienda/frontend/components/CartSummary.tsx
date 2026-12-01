'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { formatPrice } from '@frontend/lib/utils'

interface CartSummaryProps {
  totalPrice: number
  onCheckout: () => void
}

export function CartSummary({ totalPrice, onCheckout }: CartSummaryProps) {

  return (
    <div className="lg:col-span-4 bg-white border border-black/10 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm sticky top-28">
      <h2 className="font-serif text-xl font-bold text-black border-b border-black/10 pb-4">
        Resumen de Compra
      </h2>

      <div className="space-y-3 text-sm text-black/70">
        <div className="flex justify-between">
          <span>Subtotal productos</span>
          <span className="font-semibold text-black">{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex justify-between">
          <span>Envíos a todo el Perú</span>
          <span className="text-black/60 font-medium">Calculado al pagar</span>
        </div>
      </div>

      <div className="pt-4 border-t border-black/10 flex justify-between items-center font-serif font-bold text-xl text-black">
        <span>Total a Pagar</span>
        <span className="text-black font-serif">{formatPrice(totalPrice)}</span>
      </div>

      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onCheckout}
        className="w-full py-4 rounded-full bg-black hover:bg-black/80 text-white uppercase tracking-[0.2em] text-xs font-semibold shadow-sm transition flex items-center justify-center gap-2"
      >
        <span>Proceder al Pago</span>
        <ArrowRight className="w-5 h-5 stroke-[1.5]" />
      </motion.button>

      <p className="text-[11px] text-center text-black/50 leading-relaxed">
        ✨ Compra 100% garantizada con atención personalizada y envíos seguros a Lima y
        provincias.
      </p>
    </div>
  )
}