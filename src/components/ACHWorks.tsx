'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Building2, Briefcase } from 'lucide-react'

type ACHCategory = 'All' | 'House Tour' | 'Construction Update' | 'Social Media Content'

type ACHWork = {
  title: string
  subtitle: string
  category: ACHCategory
  brand: 'ACH Global Corp Brokerage' | 'ACH Global Corp Construction' | 'ACH Global Corp'
  file: string
  description: string
}

const works: ACHWork[] = [
  {
    title: 'Amara Subdivision House Tour',
    subtitle: 'Property Showcase',
    category: 'House Tour',
    brand: 'ACH Global Corp Brokerage',
    file: 'https://ik.imagekit.io/nyh9jotup/ach/ach_amara_tour.mp4',
    description: 'A full walkthrough of an available property in Amara Subdivision — highlighting layout, finishes, and lifestyle appeal for prospective buyers.',
  },
  {
    title: 'Cebu Royale Estate House 35 — House Tour',
    subtitle: 'Property Showcase',
    category: 'House Tour',
    brand: 'ACH Global Corp Brokerage',
    file: 'https://ik.imagekit.io/nyh9jotup/ach/ach_cebu_royale_tour.mp4',
    description: 'Showcasing House 35 in Cebu Royale Estate — a premium residential unit tour designed to attract qualified buyers in the Cebu real estate market.',
  },
  {
    title: 'Metropolis Subdivision House Tour',
    subtitle: 'Property Showcase',
    category: 'House Tour',
    brand: 'ACH Global Corp Brokerage',
    file: 'https://ik.imagekit.io/nyh9jotup/ach/ach_metropolis_tour.mp4',
    description: 'An immersive house tour of a property in Metropolis Subdivision, showcasing modern living spaces and neighborhood amenities.',
  },
  {
    title: 'San Antonio Village House Tour',
    subtitle: 'Property Showcase',
    category: 'House Tour',
    brand: 'ACH Global Corp Brokerage',
    file: 'https://ik.imagekit.io/nyh9jotup/ach/ach_san_antonio_tour.mp4',
    description: 'A guided video tour of a residential property in San Antonio Village, highlighting key features for potential homeowners and investors.',
  },
  {
    title: 'Vista Grande House Tour',
    subtitle: 'Property Showcase',
    category: 'House Tour',
    brand: 'ACH Global Corp Brokerage',
    file: 'https://ik.imagekit.io/nyh9jotup/ach/ach_vista_grande_tour.mp4',
    description: 'Exploring an available home in Vista Grande — presenting the property\'s space, finishes, and value proposition to prospective buyers.',
  },
  {
    title: 'Ananda House 145 — Construction Update',
    subtitle: 'Progress Documentation',
    category: 'Construction Update',
    brand: 'ACH Global Corp Construction',
    file: 'https://ik.imagekit.io/nyh9jotup/ach/ach_ananda_update.mp4',
    description: 'A construction progress update for Ananda House 145, documenting structural developments and build quality for clients and stakeholders.',
  },
  {
    title: 'Five Reasons to Invest in a Durable Home',
    subtitle: 'Educational Content',
    category: 'Social Media Content',
    brand: 'ACH Global Corp Construction',
    file: 'https://ik.imagekit.io/nyh9jotup/ach/ach_five_reasons.mp4',
    description: 'A promotional social media video presenting five compelling reasons why investing in a durable, well-built home is a long-term financial advantage.',
  },
  {
    title: 'Social Media Reel',
    subtitle: 'Brand Content',
    category: 'Social Media Content',
    brand: 'ACH Global Corp',
    file: 'https://ik.imagekit.io/nyh9jotup/ach/ach_social_post.mp4',
    description: 'A short-form social media content piece created for ACH Global Corp — crafted for engagement, reach, and brand visibility across digital platforms.',
  },
]

const categories: ACHCategory[] = ['All', 'House Tour', 'Construction Update', 'Social Media Content']

const brandColor: Record<string, string> = {
  'ACH Global Corp Brokerage':    'text-green-700',
  'ACH Global Corp Construction': 'text-earth-700',
  'ACH Global Corp':              'text-green-800',
}

const catColor: Record<ACHCategory, string> = {
  'All':                   '',
  'House Tour':            'bg-green-100 text-green-800 border-green-200',
  'Construction Update':   'bg-earth-100 text-earth-800 border-earth-200',
  'Social Media Content':  'bg-green-800 text-white border-green-900',
}

function VideoCard({ work, idx }: { work: ACHWork; idx: number }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const toggle = () => {
    if (!videoRef.current) return
    if (playing) {
      videoRef.current.pause()
      setPlaying(false)
    } else {
      videoRef.current.play()
      setPlaying(true)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="group bg-white rounded-2xl overflow-hidden border border-earth-200 shadow-sm hover:shadow-lg hover:border-green-300 transition-all duration-300 flex flex-col"
    >
      {/* Video */}
      <div className="relative aspect-video bg-earth-900 overflow-hidden cursor-pointer" onClick={toggle}>
        <video
          ref={videoRef}
          src={work.file}
          className="w-full h-full object-cover"
          loop
          playsInline
          onEnded={() => setPlaying(false)}
        />
        {/* Overlay */}
        <div className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity duration-300 ${playing ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
          <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-xl">
            {playing
              ? <Pause size={20} className="text-green-900" />
              : <Play size={20} className="text-green-900 translate-x-0.5" />
            }
          </div>
        </div>
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${catColor[work.category]}`}>
            {work.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className={`text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1 ${brandColor[work.brand]}`}>
          <Building2 size={11} />
          {work.brand}
        </p>
        <h3 className="font-black font-display text-base tracking-tight text-foreground uppercase leading-tight mb-2 group-hover:text-green-800 transition-colors">
          {work.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed flex-1">
          {work.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function ACHWorks() {
  const [activeCategory, setActiveCategory] = useState<ACHCategory>('All')

  const filtered = activeCategory === 'All' ? works : works.filter(w => w.category === activeCategory)
  const counts = categories.reduce((acc, c) => {
    acc[c] = c === 'All' ? works.length : works.filter(w => w.category === c).length
    return acc
  }, {} as Record<string, number>)

  return (
    <section id="ach-works" className="py-24 bg-gradient-to-b from-earth-100/40 via-earth-50 to-earth-100/30">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-bold mb-4 border border-green-200">
              <Briefcase size={15} />
              Social Media Management
            </div>
            <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter uppercase text-foreground">
              ACH <span className="text-green-700">Works</span>
            </h2>
          </div>
          <p className="text-earth-600 max-w-sm text-base md:text-right">
            Video content produced for ACH Global Corp — spanning property tours, construction updates, and social media campaigns.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${
                activeCategory === cat
                  ? 'bg-green-800 text-white border-green-800 shadow-md shadow-green-800/20'
                  : 'bg-white text-earth-700 border-earth-200 hover:border-green-400 hover:text-green-700'
              }`}
            >
              {cat}
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${activeCategory === cat ? 'bg-white/20' : 'bg-earth-100'}`}>
                {counts[cat]}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((work, idx) => (
            <VideoCard key={work.file} work={work} idx={idx} />
          ))}
        </div>

      </div>
    </section>
  )
}
