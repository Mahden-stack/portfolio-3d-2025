'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

const navLinks = [
  { name: 'ACCUEIL', href: '#home' },
  { name: 'PROJETS', href: '#projects' },
  { name: 'STACK', href: '#stack' },
  { name: 'CONTACT', href: '#contact' },
]

export default function Navigation() {
  // État pour gérer l'ouverture du menu mobile
  const [isOpen, setIsOpen] = useState(false)

  // Fonction pour fermer le menu quand on clique sur un lien
  const handleLinkClick = () => {
    setIsOpen(false)
  }

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 md:px-12 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]"
      >
        {/* LOGO */}
        <div className="flex items-center gap-2 z-50">
          <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
          <span className="font-bold text-lg tracking-widest text-white">
            HAIDARA <span className="text-gray-500">MAHAMANE</span>
          </span>
        </div>

        {/* --- MENU DESKTOP (Caché sur mobile) --- */}
        <ul className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className="relative group">
                <span className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300">
                  {link.name}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-green-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* --- BOUTON BURGER MOBILE (Visible uniquement sur mobile) --- */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden z-50 text-white p-2 focus:outline-none"
        >
          {isOpen ? (
            // ICÔNE CROIX (X)
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            // ICÔNE BURGER (3 lignes)
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
        </button>
      </motion.nav>

      {/* --- MENU MOBILE OVERLAY --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
              >
                <Link 
                  href={link.href} 
                  onClick={handleLinkClick} // Ferme le menu au clic
                  className="text-2xl font-bold text-white tracking-widest hover:text-green-500 transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            
            {/* Décoration en bas du menu mobile */}
            <div className="absolute bottom-10 w-full text-center">
                <div className="h-[1px] w-24 bg-green-500/50 mx-auto mb-4"></div>
                <p className="text-xs text-gray-500 font-mono">SYSTEM V1.0</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}