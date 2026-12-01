'use client'

import React from 'react'
import { CheckCircle2, ArrowLeft, ShoppingBag } from 'lucide-react'
import Link from 'next/link'

interface OrderSuccessProps {
  orderId: string
  paymentMethod: 'YAPE' | 'PLIN' | 'TRANSFERENCIA'
  totalPrice: number
}

export function OrderSuccess({ orderId, paymentMethod }: OrderSuccessProps) {
  return (
    <div className="min-h-screen bg-[#F9F8F6] text-black flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white border border-black/10 p-8 rounded-3xl shadow-sm text-center space-y-6">
        <CheckCircle2 className="w-16 h-16 text-black stroke-[1.5] mx-auto" />
        <h1 className="font-serif text-2xl font-bold text-black">¡Pedido Registrado con Éxito!</h1>
        <p className="text-sm text-black/70">
          Tu pago mediante{' '}
          <span className="uppercase text-black font-semibold">{paymentMethod}</span> ha sido
          registrado y el comprobante ha sido enviado automáticamente al correo de Sharol para su verificación y confirmación.
        </p>
        <div className="bg-[#F4F2EE] p-4 rounded-xl text-left border border-black/10">
          <span className="text-xs font-semibold text-black/60 uppercase tracking-wider block">
            Código de Pedido:
          </span>
          <span className="font-mono text-sm font-bold text-black">{orderId}</span>
        </div>

        <Link
          href="/"
          className="block w-full py-3 bg-transparent border border-black/20 text-black uppercase tracking-[0.2em] hover:bg-black hover:text-white font-medium rounded-2xl transition text-xs flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
          Volver a la Tienda
        </Link>
        
        <Link
          href="/carrito"
          className="block w-full py-3 bg-black hover:bg-black/80 text-white uppercase tracking-[0.2em] text-xs font-semibold rounded-2xl transition flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
          Ver mi Carrito
        </Link>
      </div>
    </div>
  )
}
