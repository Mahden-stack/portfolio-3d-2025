'use client'

import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="min-h-screen w-full px-8 py-24 relative z-10 flex items-center justify-center">
      
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* COLONNE GAUCHE : Textes */}
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            PRET À <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
              COLLABORER ?
            </span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed">
            Vous avez un projet complexe ? Une architecture à redéfinir ? 
            Ou besoin d'intégrer de l'IA dans vos processus métier ?
            <br/><br/>
            Initialisez le protocole de communication ci-contre.
          </p>

          <div className="flex gap-4">
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm">
                <span className="block text-xs text-gray-500 mb-1">EMAIL</span>
                <span className="text-white font-mono">contact@haidara.dev</span>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10 backdrop-blur-sm">
                <span className="block text-xs text-gray-500 mb-1">LOCALISATION</span>
                <span className="text-white font-mono">Bamako, Mali 🇲🇱</span>
            </div>
          </div>
        </motion.div>

        {/* COLONNE DROITE : Le Formulaire */}
        <motion.form 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-black/40 border border-white/10 p-8 rounded-2xl backdrop-blur-md space-y-6"
        >
          <div className="space-y-2">
            <label className="text-xs font-bold text-green-500 tracking-widest uppercase">Identité</label>
            <input 
              type="text" 
              placeholder="Votre Nom / Société" 
              className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-green-500 tracking-widest uppercase">Canal de retour</label>
            <input 
              type="email" 
              placeholder="votre@email.com" 
              className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-green-500 tracking-widest uppercase">Données du projet</label>
            <textarea 
              rows={4} 
              placeholder="Décrivez brièvement votre besoin technique..." 
              className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors resize-none"
            />
          </div>

          <button className="w-full bg-white text-black font-bold py-4 rounded hover:bg-green-400 transition-colors tracking-widest">
            INITIALISER TRANSMISSION
          </button>

        </motion.form>
      </div>

    </section>
  )
}