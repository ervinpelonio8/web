import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import NewsCoverage from '@/components/NewsCoverage'
import ACHWorks from '@/components/ACHWorks'
import BisayaMagazine from '@/components/BisayaMagazine'
import Publications from '@/components/Publications'
import Thesis from '@/components/Thesis'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <NewsCoverage />
      <ACHWorks />
      <BisayaMagazine />
      <Publications />
      <Thesis />
      <Projects />
      <Contact />
    </main>
  )
}

