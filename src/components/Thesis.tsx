'use client'

import { motion } from 'framer-motion'
import { GraduationCap, ExternalLink, BookOpen } from 'lucide-react'

const theses = [
  {
    title: "Societal Issues in Jose Garcia Villa's Footnote to Youth",
    date: 'Jan 10, 2022',
    publisher: 'Ukiyoto Philippines',
    link: 'https://www.ukiyotophilippines.com/product-page/societal-issues-in-jose-garcia-villa-s-footnote-to-youth',
    image: '/assets/thesis_societal_issues.avif',
    description: 'A literary analysis exploring the societal themes and issues embedded in Jose Garcia Villa\'s celebrated short story, examining class, identity, and youth in Filipino society.',
  },
  {
    title: 'Narratives of Folklore in Boljoon, Cebu – Beliefs, Myths, and Customs',
    date: '2026',
    publisher: 'ResearchGate',
    link: 'https://www.researchgate.net/publication/400578888_Narratives_of_Folklore_in_Southern_Cebu_-_Beliefs_Myths_and_Customs',
    image: '/assets/thesis_narratives_folklore.png',
    description: 'A scholarly documentation of the oral traditions, mythologies, and cultural customs of Boljoon, Cebu — preserving the voice of Southern Cebuano heritage through narrative research.',
  },
]

export default function Thesis() {
  return (
    <section id="thesis" className="py-24 bg-gradient-to-b from-earth-200/50 via-earth-50 to-earth-100/40">
      <div className="container mx-auto px-6 max-w-6xl">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-bold mb-4 border border-green-200">
              <GraduationCap size={16} />
              Academic Research
            </div>
            <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter uppercase text-foreground">
              Published <span className="text-green-700">Theses</span>
            </h2>
          </div>
          <p className="text-earth-600 max-w-sm text-base md:text-right">
            Peer-reviewed and published academic research in Philippine literature and cultural studies.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {theses.map((thesis, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group bg-white rounded-3xl overflow-hidden border border-earth-200 shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Cover image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-earth-100 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10" />
                <img
                  src={thesis.image}
                  alt={thesis.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="bg-green-800 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                    {thesis.date}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-green-700 mb-3 flex items-center gap-1.5">
                  <BookOpen size={12} />
                  {thesis.publisher}
                </p>
                <h3 className="font-black font-display text-2xl tracking-tight text-foreground uppercase leading-tight mb-4 group-hover:text-green-800 transition-colors">
                  {thesis.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {thesis.description}
                </p>
                <a
                  href={thesis.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-800 text-white text-sm font-bold rounded-xl hover:bg-green-700 transition-colors shadow-md shadow-green-800/20"
                >
                  <ExternalLink size={14} />
                  View Published Work
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
