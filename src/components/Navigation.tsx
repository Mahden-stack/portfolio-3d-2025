'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const navLinks = [
  { name: 'ACCUEIL', href: '#home' },
  { name: 'PROJETS', href: '#projects' },
  { name: 'STACK', href: '#stack' },
  { name: 'CONTACT', href: '#contact' },
]

export default function Navigation() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 md:px-12"
    >
      {/* LOGO à gauche */}
      <div className="flex items-center gap-2">
        <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse" />
        <span className="font-bold text-lg tracking-widest text-white">
          HAIDARA <span className="text-gray-500">.DEV</span>
        </span>
      </div>

      {/* LIENS à droite (Cache sur mobile, visible sur Desktop) */}
      <ul className="hidden md:flex gap-8">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="relative group">
              <span className="text-sm font-medium text-gray-400 hover:text-white transition-colors duration-300">
                {link.name}
              </span>
              {/* Petite ligne verte qui apparait au hover */}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-green-400 transition-all duration-300 group-hover:w-full" />
            </Link>
          </li>
        ))}
      </ul>

      {/* BOUTON MOBILE (Menu burger simple pour l'instant) */}
      <div className="md:hidden text-white cursor-pointer">
        Menu
      </div>
    </motion.nav>
  )
}