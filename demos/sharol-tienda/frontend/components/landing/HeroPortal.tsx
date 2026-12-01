'use client'

import { forwardRef } from 'react'
import { Sparkles, ChevronDown } from 'lucide-react'

export const HeroPortal = forwardRef<HTMLDivElement>(function HeroPortal(_, ref) {
  return (
    <div
      ref={ref}
      className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none bg-[#F4F2EE] px-4 text-center overflow-hidden border-b border-black/10"
    >
      <div className="relative z-10 max-w-4xl mx-auto space-y-8">
        <div className="w-24 h-24 mx-auto overflow-hidden border border-black shadow-lg">
          <img src="/logo.jpeg" alt="Sharol Logo" className="w-full h-full object-cover" />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-black text-white text-[10px] font-semibold tracking-[0.25em] uppercase">
          <Sparkles className="w-3.5 h-3.5 text-white" />
          <span>Experiencia Exclusiva</span>
        </div>

        <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-black">
          Para mujeres que van por <span className="italic font-serif">más</span>
        </h1>

        <p className="text-black/70 text-base sm:text-xl font-light tracking-widest uppercase max-w-2xl mx-auto">
          Desliza hacia abajo para explorar el universo de joyería, carteras y alta moda.
        </p>

        <div className="pt-8 flex flex-col items-center gap-2 text-black/60">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">Desliza para explorar</span>
          <ChevronDown className="w-5 h-5 stroke-[1.5]" />
        </div>
      </div>
    </div>
  )
})
