'use client'

import { useState, useEffect } from 'react'
import Scene from '@/components/Scene'
import Projects from '@/components/Projects'
import Stack from '@/components/Stack'
// 1. Nouveaux imports
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const [section, setSection] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const height = window.innerHeight

      // 2. Logique mise à jour pour inclure le contact
      // Home (0) -> Projets (1) -> Stack (2) -> Contact (3)
      if (scrollY < height * 0.5) setSection(0)
      else if (scrollY < height * 1.5) setSection(1)
      else if (scrollY < height * 2.5) setSection(2)
      else setSection(3) // Nouvelle section Contact
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="relative w-full overflow-x-hidden">
      
      <div className="fixed inset-0 z-0">
        <Scene section={section} />
      </div>

      <div className="relative z-10">
        
        {/* SECTION 0 : HOME */}
        <section id="home" className={`h-screen flex flex-col items-center justify-center pointer-events-none transition-opacity duration-500 ${section !== 0 ? 'opacity-0' : 'opacity-100'}`}>
          <div className="text-center space-y-4 select-none">
            <div className="inline-block px-3 py-1 mb-4 text-xs font-mono text-green-400 border border-green-500/30 rounded-full bg-black/50 backdrop-blur-sm">
              SYSTEM ONLINE • V 1.0
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">
              ARCHITECTE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">WEB</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-light tracking-widest uppercase mt-4">
              Spécialiste Applications Complexes
            </p>
          </div>
          <div className="absolute bottom-10 flex justify-center pointer-events-auto">
            <a href="#projects" className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
              Voir les Projets
            </a>
          </div>
        </section>

        {/* SECTION 1 : PROJETS */}
        <Projects />

        {/* SECTION 2 : STACK */}
        <Stack />
        
        {/* SECTION 3 : CONTACT (Nouveau) */}
        <Contact />

        {/* FOOTER (Nouveau) */}
        <Footer />
        
      </div>
    </main>
  )
}