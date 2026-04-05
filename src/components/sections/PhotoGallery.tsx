'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { photos } from '@/lib/data'

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const currentPhoto = lightbox !== null ? photos[lightbox] : null

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: 'var(--warm-white)' }}>
      <div className="absolute inset-0 opacity-20 pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, var(--lavender) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <p className="font-dancing text-xl mb-3" style={{ color: 'var(--rose-gold)' }}>captured moments</p>
          <h2 className="font-playfair text-4xl md:text-6xl font-bold mb-4" style={{ color: 'var(--deep-mauve)' }}>
            Your Beauty, Through Frames
          </h2>
          <p className="font-lora text-base italic max-w-lg mx-auto mb-2" style={{ color: 'var(--mauve)', opacity: 0.8 }}>
            "Every photo proves that you are a literal goddess. God(or reima) how did I get so lucky?"
            </p>
    
        </motion.div>

        <div className="divider mb-12" />

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (i % 4) * 0.1 }}
              className="photo-item break-inside-avoid rounded-2xl overflow-hidden"
              style={{ marginBottom: '1rem' }}
              onClick={() => setLightbox(i)}
              data-hover
            >
              <div
                className="relative overflow-hidden rounded-2xl flex items-center justify-center"
                style={{
                  height: i % 3 === 0 ? '220px' : i % 3 === 1 ? '160px' : '200px',
                  background: `linear-gradient(135deg, ${i % 2 === 0 ? 'var(--blush)' : 'var(--lavender)'}, var(--cream))`,
                }}
              >
               
                <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    className="object-cover"
                />
                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center opacity-0"
                  whileHover={{ opacity: 1 }}
                  style={{ background: 'rgba(93,26,58,0.3)', backdropFilter: 'blur(4px)' }}
                >
                  <span className="text-white text-2xl">🔍</span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Usage note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center p-6 rounded-2xl"
          style={{ background: 'rgba(201,149,108,0.08)', border: '1px solid rgba(201,149,108,0.2)' }}
        >
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && currentPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(26,10,15,0.9)', backdropFilter: 'blur(12px)' }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="relative max-w-2xl w-full rounded-3xl overflow-hidden"
              style={{ background: 'var(--cream)' }}
              onClick={e => e.stopPropagation()}
            >
              <div className="p-4 pb-0">
                <div className="relative w-full rounded-2xl overflow-hidden flex items-center justify-center"
                  style={{ height: '65vh', maxHeight: '700px', minHeight: '300px', background: 'var(--blush)' }}>
                  <Image
                    src={currentPhoto.src}
                    alt={currentPhoto.caption}
                    fill
                    className="object-contain p-2"
                  />
                </div>
              </div>
              <div className="p-6 text-center">
                <p className="font-dancing text-lg" style={{ color: 'var(--rose-gold)' }}>{currentPhoto.caption}</p>
              </div>

              {/* Navigation */}
              <div className="absolute top-1/2 left-4 -translate-y-1/2">
                <button
                  onClick={() => setLightbox(Math.max(0, lightbox - 1))}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center"
                  style={{ color: 'var(--mauve)' }}
                  disabled={lightbox === 0}
                >
                  ←
                </button>
              </div>
              <div className="absolute top-1/2 right-4 -translate-y-1/2">
                <button
                  onClick={() => setLightbox(Math.min(photos.length - 1, lightbox + 1))}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center"
                  style={{ color: 'var(--mauve)' }}
                  disabled={lightbox === photos.length - 1}
                >
                  →
                </button>
              </div>

              {/* Close */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-sm"
                style={{ color: 'var(--mauve)' }}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
