'use client'

import { motion } from 'framer-motion'
import { Briefcase, HeartHandshake } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      role: "Social Media Manager | Real Estate Creatives",
      company: "ACH Global Corporation",
      period: "2025 – Present",
      bullets: [
        { label: "Ecosystem Integration", text: "Synchronizes and manages strategy for 8 distinct accounts across Facebook, TikTok, Instagram, and YouTube to ensure brand consistency and cross-platform growth." },
        { label: "Content Creation", text: "Captures and edits short-form video content, including property tours and project updates tailored for connected multi-platform engagement." },
        { label: "Inquiry Management", text: "Primary digital point of contact, managing real-time replies to inquiries across all integrated social platforms." },
        { label: "Performance Tracking", text: "Analyzes KPIs to optimize cross-platform marketing, driving lead generation and brand awareness." },
      ]
    },
    {
      role: "Associate News Writer",
      company: "Mandaue City Local Government Unit",
      period: "2023 – 2025",
      bullets: [
        { label: "Public Service Communications", text: "Produced articles and informational posts for public service initiatives and social platforms." },
        { label: "Project Management", text: "Efficiently handled multiple writing projects simultaneously under strict government deadlines." },
        { label: "Field Reporting", text: "Developed reports and updates based on on-site activities and local public service events." },
      ]
    },
    {
      role: "ESL Teacher (One-on-One)",
      company: "EV Academy",
      period: "2022 – 2023",
      bullets: [
        { label: "Personalized Instruction", text: "Delivered intensive English lessons to international students across varied age groups." },
        { label: "Virtual Adaptation", text: "Adapted complex physical materials for effective virtual delivery via camera-sharing and Google Meet." },
        { label: "Schedule Coordination", text: "Managed transitions and scheduling for high-volume private sessions in a student-centered environment." },
      ]
    }
  ]

  const affiliations = [
    {
      role: "Writer",
      organization: "BATHALAD - Sugbo Literary Group",
      period: "2023 - Present",
      image: "/assets/bathalad_logo.jpg"
    },
    {
      role: "Contributor & Writer",
      organization: "Bisaya Magazine",
      period: "2023 - Present",
      image: "/assets/IMG_4841.jpg" // Magazine Cover
    },
    {
      role: "Contributor / Writer",
      organization: "KABISDAK Bisaya Literary Lighthouse",
      period: "2021 - Present",
      image: "/assets/kabisdak.png"
    },
    {
      role: "Member / Writer",
      organization: "Sunday Club Writers Group",
      period: "2022 - Present",
      image: "/assets/sunday_club.jpg"
    },
    {
      role: "Contributor / Writer",
      organization: "SunStar Superbalita Cebu",
      period: "2021 - Present",
      image: "/assets/sunstar_icon.png"
    }
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-earth-100/60 via-earth-50 to-earth-100/40 border-t border-earth-100">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter uppercase text-foreground mb-4">
            Professional <span className="text-green-700">Experience</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A timeline of my professional journey in writing, teaching, and reporting.
          </p>
        </div>

        <div className="flex flex-col gap-32">
          
          {/* Work Experience */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-green-100 text-green-800 rounded-lg">
                <Briefcase size={24} />
              </div>
              <h3 className="text-3xl md:text-4xl font-black font-display tracking-tighter uppercase text-foreground">Work History</h3>
            </div>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-earth-300 before:to-transparent">
              
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-earth-200 text-earth-600 group-[.is-active]:bg-earth-600 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-earth-50 p-6 rounded-2xl shadow-sm border border-earth-200 hover:shadow-md transition-shadow">
                    <div className="flex flex-wrap justify-between items-start mb-1 gap-2">
                      <h4 className="font-black font-display tracking-tight text-foreground text-lg uppercase leading-tight">{exp.role}</h4>
                      <span className="text-xs font-medium bg-white text-earth-700 py-1 px-3 border border-earth-200 rounded-full shrink-0">{exp.period}</span>
                    </div>
                    <p className="text-green-700 font-bold text-sm mb-3 uppercase tracking-wide">{exp.company}</p>
                    <ul className="space-y-1.5">
                      {exp.bullets.map((b, bidx) => (
                        <li key={bidx} className="text-gray-600 text-sm leading-relaxed flex gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-earth-400 shrink-0"></span>
                          <span><span className="font-semibold text-foreground">{b.label}:</span> {b.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
              
            </div>
          </div>

          {/* Affiliations */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-green-100 text-green-800 rounded-lg">
                <HeartHandshake size={24} />
              </div>
              <h3 className="text-3xl md:text-4xl font-black font-display tracking-tighter uppercase text-foreground">Affiliations</h3>
            </div>

            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {affiliations.map((affil, idx) => (
                <motion.div 
                  key={idx} 
                  variants={item}
                  className="bg-earth-50 rounded-2xl p-4 flex items-center gap-4 border border-earth-200 shadow-sm hover:border-green-400 transition-all hover:shadow-md group"
                >
                  <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-earth-100 relative shadow-inner">
                    {affil.image ? (
                      <img src={affil.image} alt={affil.organization} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-display font-bold text-earth-400 text-2xl">
                        {affil.organization.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 leading-tight mb-1 group-hover:text-earth-700 transition-colors">{affil.organization}</h4>
                    <p className="text-sm font-medium text-gray-600 mb-1">{affil.role}</p>
                    <p className="text-xs text-gray-400 font-medium">{affil.period}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
