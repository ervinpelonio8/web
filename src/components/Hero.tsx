'use client'

import { motion } from 'framer-motion'
import { ArrowRight, FileText, Mail } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 bg-gradient-to-b from-earth-50 via-earth-50 to-earth-100/80">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-earth-100 blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-green-50 blur-3xl opacity-60 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 max-w-2xl"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-800 text-white font-bold text-sm tracking-wide shadow-lg shadow-green-800/20">
                <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse"></span>
                Licensed Professional Teacher
              </span>
              <span className="inline-flex items-center px-5 py-2.5 rounded-full bg-earth-800 text-white font-bold text-sm tracking-wide shadow-lg shadow-earth-800/20">
                🎓 Cum Laude
              </span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black font-display text-gray-900 leading-[0.85] tracking-tighter mb-6 uppercase">
              JESSABELE
              <span className="block text-earth-800 mt-2">BENTAZAL</span>
            </h1>
            
            <h2 className="text-xl md:text-3xl text-gray-600 mb-8 font-medium leading-relaxed tracking-tight max-w-2xl">
              Detail-oriented News & Content Writer dedicated to telling stories that inform and empower.
            </h2>
            
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="group flex items-center gap-2 px-6 py-3 bg-earth-800 hover:bg-earth-900 text-white rounded-lg font-medium transition-all shadow-lg shadow-earth-800/20">
                View My Work
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="flex items-center gap-2 px-6 py-3 bg-white border border-earth-200 hover:border-earth-800 hover:text-earth-800 text-gray-800 rounded-lg font-medium transition-all shadow-sm">
                <Mail size={18} />
                Contact Me
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex-1 flex justify-center md:justify-end w-full"
          >
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-earth-200 rounded-full blur-2xl opacity-60 animate-pulse" />
              <div className="relative z-10 w-full h-full rounded-2xl shadow-2xl border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-500 overflow-hidden">
                <img
                  src="/assets/IMG_4721.jpg"
                  alt="Jessabele Bentazal"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:-left-6 md:translate-x-0 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-3 z-20 whitespace-nowrap"
              >
                <div className="p-2 bg-green-50 rounded-lg text-green-700">
                  <FileText size={24} />
                </div>
                <div>
                  <p className="text-xs text-green-700 font-medium">Experience</p>
                  <p className="font-bold text-gray-900 leading-tight">News Reporter</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
