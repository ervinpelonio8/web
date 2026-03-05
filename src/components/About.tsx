'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Award, BookOpen, Search } from 'lucide-react'

export default function About() {
  const educationDetails = [
    { title: "Bachelor of Arts in Literature", subtitle: "Cum Laude", icon: <GraduationCap size={20} /> },
    { title: "Mamamalak of the Year", subtitle: "2022 Awardee", icon: <Award size={20} /> },
    { title: "Civil Service Eligibility", subtitle: "Honor Graduate", icon: <BookOpen size={20} /> }
  ]

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-earth-100/80 via-earth-50 to-earth-100/60 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img 
                src="/assets/grad pic 1.jpg" 
                alt="Graduation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <p className="text-white font-display text-3xl font-bold tracking-tighter uppercase">Cebu Normal University</p>
                <p className="text-earth-300 font-bold tracking-widest text-sm mt-1">2018 - 2022</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-7/12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-earth-50 text-earth-700 text-sm font-semibold mb-6 border border-earth-200">
              <Search size={16} />
              About My Journey
            </div>
            
            <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter mb-8 text-foreground leading-[0.9]">
              EMPOWERING VOICES <br/> THROUGH <span className="text-green-700">STORYTELLING</span>
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              I am an adaptable Licensed Professional Teacher and News/Content Writer with extensive experience creating engaging, accurate articles and digital content. I thrive on research, editing, and creative writing.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed mb-10 border-l-4 border-earth-500 pl-6 italic bg-earth-50/50 py-4 pr-4 rounded-r-lg">
              "My dream is to use my skills to tell stories that inform and empower giving people a voice so they are heard, seen, and feel a deep sense of belonging in the world."
            </p>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {educationDetails.map((item, idx) => (
                <div key={idx} className="relative bg-white border-2 border-earth-200 rounded-2xl p-6 hover:border-green-500 transition-all hover:shadow-xl group shadow-md overflow-hidden">
                  {/* Accent top bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-700 to-earth-600 opacity-80 group-hover:opacity-100 transition-opacity" />
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-100 to-earth-100 flex items-center justify-center text-green-800 mb-5 shadow-sm group-hover:from-green-700 group-hover:to-earth-700 group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <h3 className="font-black font-display text-lg tracking-tight text-foreground leading-tight mb-2 uppercase">{item.title}</h3>
                  <p className="text-sm text-green-700 font-bold">{item.subtitle}</p>
                </div>
              ))}
            </div>

          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
