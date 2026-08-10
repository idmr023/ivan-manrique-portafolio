'use client'

import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote, Star, PenLine, Loader2, Lock } from 'lucide-react'
import { ReviewModal } from '@frontend/components/ReviewModal'
import { AccountModal } from '@frontend/components/AccountModal'
import { useAuth } from '@frontend/context/AuthContext'

interface Review {
  id: string
  name: string
  city: string
  rating: number
  comment: string
  createdAt: string
}

const FALLBACK: Review[] = [
  {
    id: 'seed-1',
    name: 'María Fernanda',
    city: 'Lima',
    rating: 5,
    comment: 'Los aretes son preciosos, se nota la calidad. El envío llegó rápido y muy bien empacado.',
    createdAt: '',
  },
  {
    id: 'seed-2',
    name: 'Camila R.',
    city: 'Arequipa',
    rating: 5,
    comment: 'Compré la cartera ejecutiva y es tal cual la foto, elegante y espaciosa.',
    createdAt: '',
  },
  {
    id: 'seed-3',
    name: 'Valeria T.',
    city: 'Trujillo',
    rating: 5,
    comment: 'Me encantó todo el proceso: desde la pasarela de pago hasta la confirmación.',
    createdAt: '',
  },
]

export function TestimonialsSection() {
  const { user } = useAuth()
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)

  const openReview = () => {
    if (user) {
      setModalOpen(true)
    } else {
      setAccountOpen(true)
    }
  }

  const loadReviews = useCallback(async () => {
    try {
      const res = await fetch('/api/reviews')
      if (!res.ok) throw new Error('Error al cargar reseñas')
      const data = await res.json()
      setReviews(data.length > 0 ? data : FALLBACK)
    } catch {
      setReviews(FALLBACK)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadReviews()
  }, [loadReviews])

  useEffect(() => {
    if (paused || reviews.length === 0) return
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % reviews.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [paused, reviews.length])

  const safeIndex = reviews.length > 0 ? index % reviews.length : 0
  const current = reviews[safeIndex]

  const handlePublished = () => {
    loadReviews()
    setIndex(0)
  }

  return (
    <section className="bg-[#F9F8F6] py-24 sm:py-32 px-6 sm:px-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-black/60 font-semibold">
            Clientes felices
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-black mt-3">
            Lo que dicen <span className="text-black italic">de nosotras</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative bg-white border border-black/10 rounded-3xl p-10 sm:p-14 text-center shadow-sm"
        >
          {loading ? (
            <div className="min-h-[10rem] flex items-center justify-center text-black/60">
              <Loader2 className="w-7 h-7 animate-spin stroke-[1.5]" />
            </div>
          ) : current ? (
            <>
              <Quote className="w-10 h-10 text-black/20 stroke-[1.5] mx-auto mb-6" />

              <div className="min-h-[10rem] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={current.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4 }}
                  >
                    <p className="font-serif text-xl sm:text-2xl text-black leading-relaxed">
                      “{current.comment}”
                    </p>
                    <div className="flex items-center justify-center gap-1 mt-6">
                      {Array.from({ length: 5 }).map((_, star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star < current.rating
                              ? 'fill-black text-black'
                              : 'fill-black/10 text-black/10'
                          }`}
                        />
                      ))}
                    </div>
                    <footer className="mt-4">
                      <p className="font-semibold text-black">{current.name}</p>
                      <p className="text-xs text-black/50 mt-0.5">{current.city}</p>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-center gap-2 mt-8">
                {reviews.map((review, dot) => (
                  <button
                    key={review.id}
                    onClick={() => setIndex(dot)}
                    aria-label={`Ver reseña ${dot + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      dot === safeIndex ? 'w-6 bg-black' : 'w-2 bg-black/20 hover:bg-black/40'
                    }`}
                  />
                ))}
              </div>
            </>
          ) : (
            <p className="min-h-[10rem] flex items-center justify-center text-black/40">
              Sé la primera en dejar una reseña.
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8"
        >
          <p className="text-sm text-black/40">¿Quieres compartir tu experiencia?</p>
          <button
            onClick={openReview}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black hover:bg-black/80 text-white uppercase tracking-[0.2em] text-xs font-semibold shadow-md transition active:scale-95"
          >
            {user ? <PenLine className="w-4 h-4 stroke-[1.5]" /> : <Lock className="w-4 h-4 stroke-[1.5]" />}
            {user ? 'Escribir una reseña' : 'Inicia sesión para reseñar'}
          </button>
        </motion.div>
      </div>

      <ReviewModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onPublished={handlePublished}
      />

      <AccountModal isOpen={accountOpen} onClose={() => setAccountOpen(false)} />
    </section>
  )
}
