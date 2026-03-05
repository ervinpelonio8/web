'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Facebook, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnjbelzo'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        const json = await res.json()
        setErrorMsg(json?.errors?.map((e: { message: string }) => e.message).join(', ') || 'Something went wrong.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Network error — please try again.')
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-earth-950 via-earth-950 to-[#1a0e09] text-white relative flex flex-col items-center">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-earth-600 rounded-full blur-[128px] opacity-20" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-earth-500 rounded-full blur-[128px] opacity-20" />
      </div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10">

        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black font-display tracking-tighter mb-6 uppercase">
            LET&apos;S WORK <span className="text-earth-400">TOGETHER</span>
          </h2>
          <p className="text-earth-100 max-w-2xl mx-auto text-lg opacity-80">
            Have a story to tell or a project in mind? I&apos;m always open to discussing new opportunities, creative writing collaborations, and news reporting roles.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Contact info */}
            <div>
              <h3 className="text-3xl font-black font-display tracking-tighter uppercase mb-6 text-white leading-none">CONTACT INFORMATION</h3>
              <div className="space-y-6">
                <a href="mailto:bentazaljessabele@gmail.com" className="flex items-center gap-4 text-earth-100 hover:text-earth-400 transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-earth-500/20 transition-colors">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Email</p>
                    <p className="font-medium">bentazaljessabele@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-earth-100">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Phone</p>
                    <p className="font-medium">+63 991 803 6067</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-earth-100">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Location</p>
                    <p className="font-medium">Cebu, Philippines</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <h4 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Follow Me</h4>
                <div className="flex gap-4">
                  <a href="https://www.linkedin.com/in/jessabele-bentazal-586505242/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-earth-500 hover:scale-110 transition-all">
                    <Linkedin size={18} />
                  </a>
                  <a href="https://web.facebook.com/sab.benism" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-earth-500 hover:scale-110 transition-all">
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div>
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full text-center gap-4 py-12"
                >
                  <CheckCircle size={56} className="text-green-400" />
                  <h3 className="text-2xl font-black font-display uppercase text-white">Message Sent!</h3>
                  <p className="text-earth-200 text-sm leading-relaxed max-w-xs">
                    Thank you for reaching out. I&apos;ll get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-2 text-sm text-earth-400 hover:text-white transition-colors underline underline-offset-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-600 transition-all placeholder:text-gray-500"
                      placeholder="Juan dela Cruz"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-600 transition-all placeholder:text-gray-500"
                      placeholder="juan@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all resize-none placeholder:text-gray-500"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                      <AlertCircle size={16} />
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 bg-earth-500 hover:bg-earth-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-earth-500/20"
                  >
                    {status === 'loading' ? (
                      <><Loader2 size={18} className="animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={18} /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        <div className="mt-16 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Jessabele Gorozon Bentazal. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
