'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export interface CategorySummary {
  name: string
  image: string
  count: number
}

export function CategoriesSection({ categories }: { categories: CategorySummary[] }) {
  return (
    <section className="bg-white py-24 sm:py-32 px-6 sm:px-12 border-t border-b border-black/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-end justify-between gap-6 mb-14 pb-4 border-b border-black/10"
        >
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-black/60 font-semibold">
              Categorías
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-black mt-2">
              Explora por <span className="italic font-serif">colección</span>
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {categories.map((category, index) => (
            <motion.a
              key={category.name}
              href="#showroom"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative aspect-[3/4] bg-[#F4F2EE] overflow-hidden border border-black/10"
            >
              <img
                src={category.image}
                alt={`Colección ${category.name}`}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-white/80 uppercase tracking-[0.25em] font-semibold">
                      {category.count} {category.count === 1 ? 'pieza' : 'piezas'}
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-white mt-1">
                      {category.name}
                    </h3>
                  </div>
                  <div className="w-9 h-9 bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                    <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
