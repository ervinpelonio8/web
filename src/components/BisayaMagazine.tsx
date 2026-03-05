'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, BookOpen, X, ChevronLeft, ChevronRight } from 'lucide-react'

const issues = [
  {
    issue: 'Agosto 2024',
    type: 'SUGILANON',
    title: 'Palandong',
    description:
      'A reflective short story published in the Agosto 2024 issue of Bisaya Magazine — featured alongside the cover story on Miss World Philippines 2024 Krishnah Gravidez.',
    images: [
      { src: '/assets/bisaya/bisaya_agosto2024_cover.jpg', label: 'Cover' },
    ],
  },
  {
    issue: 'Disyembre 2024',
    type: 'GUMALAYSAY',
    title: 'Ang Pagdunggo sa MV Doulos Hope sa Sugbo',
    description:
      'A narrative feature article published in the Disyembre 2024 issue of Bisaya Magazine — documenting the arrival of the MV Doulos Hope floating library in Cebu, a landmark cultural event for book lovers across the Visayas.',
    images: [
      { src: '/assets/bisaya/bisaya_dis2024_cover.jpg',   label: 'Cover' },
      { src: '/assets/bisaya/bisaya_dis2024_spread.jpg',  label: 'Article' },
      { src: '/assets/bisaya/bisaya_agosto2024_spread.jpg', label: 'Spread' },
    ],
  },
]

type LightboxState = { issueIdx: number; imgIdx: number } | null

export default function BisayaMagazine() {
  const [lightbox, setLightbox] = useState<LightboxState>(null)

  const openLightbox = (issueIdx: number, imgIdx: number) => setLightbox({ issueIdx, imgIdx })
  const closeLightbox = () => setLightbox(null)

  const prev = () => {
    if (!lightbox) return
    const len = issues[lightbox.issueIdx].images.length
    setLightbox({ ...lightbox, imgIdx: (lightbox.imgIdx - 1 + len) % len })
  }
  const next = () => {
    if (!lightbox) return
    const len = issues[lightbox.issueIdx].images.length
    setLightbox({ ...lightbox, imgIdx: (lightbox.imgIdx + 1) % len })
  }

  const lightboxIssue = lightbox !== null ? issues[lightbox.issueIdx] : null
  const lightboxSrc = lightbox !== null
    ? lightboxIssue!.images[lightbox.imgIdx].src
    : ''
  const lightboxLabel = lightbox !== null
    ? lightboxIssue!.images[lightbox.imgIdx].label
    : ''

  return (
    <section id="bisaya-magazine" className="py-28 bg-gradient-to-b from-green-900 via-green-900 to-earth-900 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-700/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-earth-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 text-green-200 rounded-full text-sm font-bold mb-6 border border-white/20 backdrop-blur">
            <Star size={14} className="fill-green-300 text-green-300" />
            National Magazine Feature
            <Star size={14} className="fill-green-300 text-green-300" />
          </div>
          <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter uppercase text-white mb-4">
            Bisaya <span className="text-green-300">Magazine</span>
          </h2>
          <p className="text-green-100/70 max-w-xl mx-auto text-base leading-relaxed">
            <span className="italic font-medium text-green-200">Nag-unang Magasin sa Binisaya</span> — the Philippines' premier Cebuano language publication, in print since 1930. Two works featured nationally.
          </p>
        </div>

        {/* Issue cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {issues.map((issue, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl overflow-hidden hover:border-green-400/40 transition-all duration-300 group"
            >
              {/* Images row */}
              <div className="flex gap-3 p-5 pb-0">
                {issue.images.map((img, imgIdx) => (
                  <div
                    key={imgIdx}
                  className="relative flex-1 h-52 rounded-xl overflow-hidden cursor-zoom-in shadow-xl"
                    onClick={() => openLightbox(idx, imgIdx)}
                  >
                    <img
                      src={img.src}
                      alt={`Bisaya Magazine ${issue.issue} ${img.label}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-2 left-0 right-0 text-center">
                      <span className="text-white text-xs font-bold bg-black/40 px-2 py-0.5 rounded-full">{img.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Content */}
              <div className="p-6 pt-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-green-400/20 text-green-300 border border-green-400/30 uppercase tracking-wider">
                    {issue.type}
                  </span>
                  <span className="text-xs text-white/50 font-medium">{issue.issue}</span>
                </div>
                <h3 className="font-black font-display text-2xl md:text-3xl tracking-tight text-white uppercase leading-tight mb-3">
                  {issue.title}
                </h3>
                <p className="text-green-100/60 text-sm leading-relaxed mb-4">
                  {issue.description}
                </p>
                <button
                  onClick={() => openLightbox(idx, 0)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-green-300 hover:text-white transition-colors"
                >
                  <BookOpen size={14} />
                  View magazine pages
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && lightboxIssue && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10 transition-colors"
              onClick={closeLightbox}
            >
              <X size={18} />
            </button>

            {/* Prev */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10 transition-colors"
              onClick={e => { e.stopPropagation(); prev() }}
            >
              <ChevronLeft size={20} />
            </button>

            {/* Image */}
            <motion.img
              key={lightboxSrc}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              src={lightboxSrc}
              alt="Magazine page"
              className="max-h-[90vh] max-w-full object-contain rounded-xl shadow-2xl"
              onClick={e => e.stopPropagation()}
            />

            {/* Next */}
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white z-10 transition-colors"
              onClick={e => { e.stopPropagation(); next() }}
            >
              <ChevronRight size={20} />
            </button>

            {/* Caption */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center">
              <p className="text-white/60 text-sm font-medium">
                {lightboxIssue.issue} · {lightboxLabel}
              </p>
              <div className="flex justify-center gap-2 mt-2">
                {lightboxIssue.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={e => { e.stopPropagation(); setLightbox({ ...lightbox!, imgIdx: i }) }}
                    className={`w-2 h-2 rounded-full transition-colors ${lightbox!.imgIdx === i ? 'bg-green-400' : 'bg-white/30'}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
