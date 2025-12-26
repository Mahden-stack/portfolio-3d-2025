'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

// Définition de la structure d'un projet
interface Project {
  id: number
  title: string
  category: "WEB ARCHITECTURE" | "IA & AUTOMATION" | "CREATIVE DEV"
  description: string
  tags: string[]
  isPrivate: boolean
  stats?: string
  link: string
  architectureImage?: string 
}

// Les données de tes projets
const projects: Project[] = [
  {
    id: 1,
    title: "ERP Logistique International",
    category: "WEB ARCHITECTURE",
    description: "Système de gestion de stocks distribué pour une société d'import-export. Gestion de milliers d'entrées quotidiennes avec synchronisation temps-réel.",
    tags: ["Laravel 10", "Redis Queues", "PostgreSQL", "Vue.js", "Docker"],
    isPrivate: true,
    stats: "Traite +10k requêtes/min",
    link: "#",
    // Image placeholder pour l'architecture (à remplacer par ton schéma plus tard)
    architectureImage: "https://images.unsplash.com/photo-1558494949-ef526bca4852?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "AI Customer Support Bot",
    category: "IA & AUTOMATION",
    description: "Agent conversationnel intelligent capable de traiter les réclamations clients et de générer des résumés automatiques pour l'équipe support.",
    tags: ["Python", "OpenAI API", "Laravel API", "Vector DB"],
    isPrivate: true,
    stats: "Réduit le temps de réponse de 4h à 5s",
    link: "#",
    architectureImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "3D Portfolio Immersif",
    category: "CREATIVE DEV",
    description: "Expérience web interactive utilisant la 3D pour présenter des compétences techniques complexes de manière visuelle.",
    tags: ["Next.js", "React Three Fiber", "Tailwind", "Framer Motion"],
    isPrivate: false,
    link: "#"
  }
]

export default function Projects() {
  // État pour gérer l'ouverture de la modale
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  // Effet pour bloquer le scroll quand la modale est ouverte
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden' // Bloque le scroll
    } else {
      document.body.style.overflow = 'unset'  // Réactive le scroll
    }
  }, [selectedProject])

  return (
    <section id="projects" className="min-h-screen w-full px-8 py-24 relative z-10 flex flex-col justify-center">
      
      {/* --- TITRE DE SECTION --- */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-16 border-l-4 border-green-500 pl-6"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white">
          PROJETS <span className="text-gray-600">SÉLECTIFS</span>
        </h2>
        <p className="text-gray-400 mt-2 font-mono text-sm">
          // Focus sur l'architecture, la scalabilité et l'IA.
        </p>
      </motion.div>

      {/* --- GRILLE DES CARTES --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto w-full">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-green-500/30 transition-all duration-300 backdrop-blur-sm flex flex-col"
          >
            
            {/* Header Carte : Catégorie + Badge Privé */}
            <div className="px-8 pt-8 flex justify-between items-start">
              <span className="text-xs font-bold tracking-widest text-green-500 uppercase">
                {project.category}
              </span>
              {project.isPrivate && (
                <div className="flex items-center gap-1 text-xs text-orange-400 border border-orange-400/30 px-2 py-1 rounded bg-orange-400/10">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <span>PRIVÉ</span>
                </div>
              )}
            </div>

            {/* Contenu Carte */}
            <div className="p-8 flex-grow">
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-green-400 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                {project.description}
              </p>

              {/* Stats de performance (si dispo) */}
              {project.stats && (
                <div className="mb-6 p-3 bg-green-900/20 border-l-2 border-green-500 rounded-r text-sm text-green-200 font-mono">
                  ⚡ {project.stats}
                </div>
              )}
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs font-mono text-gray-400 bg-white/5 px-2 py-1 rounded border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Carte : Boutons */}
            <div className="p-8 pt-0 mt-auto">
              {project.isPrivate ? (
                <button 
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-3 flex items-center justify-center gap-2 border border-white/20 rounded text-white text-sm font-bold hover:bg-white hover:text-black transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>
                  VOIR L'ARCHITECTURE
                </button>
              ) : (
                <a href={project.link} className="w-full py-3 flex items-center justify-center gap-2 bg-white text-black rounded text-sm font-bold hover:bg-green-400 transition-colors">
                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                   VOIR LE CODE
                </a>
              )}
            </div>

          </motion.div>
        ))}
      </div>

      {/* --- MODALE (POP-UP) --- */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            // Z-INDEX 100 pour passer au dessus de tout
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111] border border-green-500/30 w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              
              {/* Header Modale */}
              <div className="bg-white/5 p-4 flex justify-between items-center border-b border-white/10 shrink-0">
                <div>
                    <h3 className="text-xl font-bold text-white">BLUEPRINT // {selectedProject.title}</h3>
                    <p className="text-xs text-green-500 font-mono">CONFIDENTIAL // READ ONLY</p>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-white/10 rounded-full text-white transition-colors"
                >
                  ✕ FERMER
                </button>
              </div>

              {/* Corps Modale (Scrollable si l'image est grande) */}
              <div className="p-6 bg-black relative overflow-y-auto custom-scrollbar">
                 <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                 
                 <div className="relative z-10 aspect-video bg-gray-900 rounded border border-white/10 flex items-center justify-center overflow-hidden mb-6">
                    {selectedProject.architectureImage ? (
                        <img 
                            src={selectedProject.architectureImage} 
                            alt="Architecture Diagram" 
                            className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                        />
                    ) : (
                        <div className="text-gray-500 font-mono">IMAGE NON DISPONIBLE</div>
                    )}
                 </div>

                 {/* Données Techniques */}
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-gray-400 border-t border-white/10 pt-6">
                    <div>
                        <span className="block text-gray-600 mb-1">STATUS</span>
                        <span className="text-green-400 font-bold">PRODUCTION</span>
                    </div>
                    <div>
                        <span className="block text-gray-600 mb-1">DATABASE</span>
                        <span className="text-gray-300">POSTGRESQL CLUSTER</span>
                    </div>
                    <div>
                        <span className="block text-gray-600 mb-1">CACHE</span>
                        <span className="text-gray-300">REDIS SHARDED</span>
                    </div>
                    <div>
                        <span className="block text-gray-600 mb-1">SECURITY</span>
                        <span className="text-gray-300">OAUTH2 / JWT</span>
                    </div>
                 </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}