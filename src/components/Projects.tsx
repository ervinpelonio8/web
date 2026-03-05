'use client'

import { motion } from 'framer-motion'
import { BookMarked } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      title: "Gagmayng Tingog 1",
      category: "Poetry Zine",
      description: "First edition of a self-published poetry collection featuring local voices and original literary pieces.",
      image: "/assets/zine cover.jpg",
      year: "2023"
    },
    {
      title: "Gagmayng Tingog 2",
      category: "Poetry Zine",
      description: "The highly anticipated continuation of the Gagmayng Tingog poetry series, expanding on the themes of local culture.",
      image: "/assets/tingog2_cover.jpg",
      year: "2024"
    }
  ]

  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-earth-100/40 via-earth-50 to-earth-200/50">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter uppercase text-foreground mb-4">
              Personal <span className="text-green-700">Projects</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Independent literary works and self-published zines showcasing creative writing outside of professional reporting.
            </p>
          </div>
          <div className="hidden md:block">
             <div className="p-4 bg-earth-100 rounded-full text-earth-800 border border-earth-200">
               <BookMarked size={32} />
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group bg-earth-50 rounded-3xl overflow-hidden border border-earth-200 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-earth-100 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-earth-50/90 backdrop-blur text-green-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {project.year}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="text-sm font-semibold text-earth-700 tracking-wider uppercase mb-2">
                  {project.category}
                </div>
                <h3 className="text-3xl md:text-4xl font-black font-display tracking-tight text-foreground mb-4 group-hover:text-green-700 transition-colors uppercase leading-none">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {project.description}
                </p>

              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  )
}
