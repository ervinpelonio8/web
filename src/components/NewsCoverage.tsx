'use client'

import { motion } from 'framer-motion'
import { Video, PlayCircle } from 'lucide-react'

export default function NewsCoverage() {
  const videos = [
    { title: "133rd Sotero Cabahug Day",                        src: "https://ik.imagekit.io/nyh9jotup/videos/133Rd%20Sotero%20Cabahug%20Day.mp4" },
    { title: "Legal Aide & Flu Vaccination at Mandaue City Jail", src: "https://ik.imagekit.io/nyh9jotup/videos/Legal_Aide_with_Flu_Vaccination_@_Mandaue_City_Jail_Male_Dorm_News.mp4" },
    { title: "Mandaue City Engineering Office Drainage Clearing",  src: "https://ik.imagekit.io/nyh9jotup/videos/Mandaue%20City%20Engineering%20Office%20Drainage%20Clearing.mp4" },
    { title: "Mandaue City Hospital Upgraded to Level 1",          src: "https://ik.imagekit.io/nyh9jotup/videos/Mandaue%20City%20Hospital%20Upgraded%20to%20Level%201.mp4" },
    { title: "Mandaue City & Maayo Hospital MOA Signing",          src: "https://ik.imagekit.io/nyh9jotup/videos/Mandaue%20City%20and%20%20Maayo%20Hospital%20MOA%20Signing.mp4" },
    { title: "Mangrove Tourism Tour",                              src: "https://ik.imagekit.io/nyh9jotup/videos/Mangrove%20Tourism%20Tour.mp4" },
    { title: "Pagpangandam sa Kalag-Kalag",                        src: "https://ik.imagekit.io/nyh9jotup/videos/PAGPANGANDAM%20SA%20KALAG-KALAG.mp4" },
    { title: "Senior Citizen Free Medical Service",                src: "https://ik.imagekit.io/nyh9jotup/videos/Senior%20Citizen%20Free%20Medical%20Service.mp4" },
  ]

  return (
    <section id="news" className="py-24 bg-gradient-to-b from-earth-900 via-earth-950 to-earth-950 text-white relative overflow-hidden">
      {/* Dark background accent to make videos pop, contrary to overall light theme to provide contrast */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-earth-800/10 blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-earth-800/30 text-earth-200 rounded-xl mb-6 ring-1 ring-earth-500/20">
            <Video size={32} />
          </div>
          <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter mb-4 uppercase">
            News <span className="text-green-400">Coverage</span>
          </h2>
          <p className="text-earth-300 max-w-2xl mx-auto text-lg">
            A selection of on-the-ground reporting and news coverage from my time at PIO Mandaue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((vid, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/50 border border-earth-800 shadow-2xl mb-4 group-hover:border-green-600/50 transition-colors">
                <video 
                  controls 
                  preload="metadata"
                  className="w-full h-full object-cover"
                >
                  <source src={vid.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="flex items-center gap-3 px-2">
                <PlayCircle size={20} className="text-earth-400 shrink-0" />
                <h3 className="text-lg font-medium text-earth-200 group-hover:text-green-400 transition-colors line-clamp-1">{vid.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  )
}
