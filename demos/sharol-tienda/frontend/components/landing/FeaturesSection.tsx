'use client'

import { motion, type Variants } from 'framer-motion'
import { Truck, Gem, HeartHandshake, ShieldCheck } from 'lucide-react'

const FEATURES = [
  {
    icon: Truck,
    title: 'Envíos a todo el Perú',
    description: 'Llega tu pedido seguro y puntual a Lima y todas las provincias del país.',
  },
  {
    icon: Gem,
    title: 'Calidad garantizada',
    description: 'Seleccionamos cada pieza con estándares exigentes de diseño y acabado.',
  },
  {
    icon: HeartHandshake,
    title: 'Atención personalizada',
    description: 'Te acompañamos por WhatsApp antes y después de tu compra.',
  },
  {
    icon: ShieldCheck,
    title: 'Compra protegida',
    description: 'Paga con Yape, Plin o contra entrega con total confianza.',
  },
]

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.32, 0.72, 0, 1] } },
}

export function FeaturesSection() {
  return (
    <section className="bg-[#F9F8F6] py-24 sm:py-32 px-6 sm:px-12 border-b border-black/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-black/60 font-semibold">
            Nuestros Pilares
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-black mt-2">
            Una experiencia <span className="italic font-serif">exclusiva</span>
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                variants={item}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group bg-[#F4F2EE] border border-black/10 p-8 hover:border-black/30 transition"
              >
                <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>
                <h3 className="font-serif font-normal text-black text-lg">{feature.title}</h3>
                <p className="text-sm text-black/70 leading-relaxed mt-2 font-light">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
