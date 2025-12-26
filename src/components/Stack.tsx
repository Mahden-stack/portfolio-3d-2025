'use client'

import { motion } from 'framer-motion'

const stackData = [
  {
    category: "CORE ENGINE (BACKEND)", // On renomme pour faire plus "Architecte"
    items: [
      { name: "Laravel 10/11", highlight: true }, // Highlight: true pour le mettre en avant
      { name: "PHP 8.2+", highlight: false },
      { name: "Eloquent ORM", highlight: false },
      { name: "MySQL / MariaDB", highlight: false },
      { name: "Redis Queues", highlight: false }
    ]
  },
  {
    category: "INTERACTIVE FRONTEND",
    items: [
      { name: "Next.js (App Router)", highlight: true },
      { name: "React Three Fiber", highlight: false },
      { name: "TypeScript", highlight: false },
      { name: "Tailwind CSS", highlight: false },
      { name: "Framer Motion", highlight: false }
    ]
  },
  {
    category: "AI & INFRASTRUCTURE",
    items: [
      { name: "Docker & Sail", highlight: false },
      { name: "Python (Automation)", highlight: false },
      { name: "OpenAI API", highlight: false },
      { name: "CI/CD (Github)", highlight: false },
      { name: "Linux Server", highlight: false }
    ]
  }
]

export default function Stack() {
  return (
    <section id="stack" className="min-h-screen w-full px-8 py-24 relative z-10 flex flex-col justify-center items-end">
      
      <div className="max-w-2xl w-full">
        {/* Titre de la section */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-right border-r-4 border-green-500 pr-6"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white">
            SYSTEM <span className="text-gray-600">SPECS</span>
          </h2>
          <p className="text-gray-400 mt-2 font-mono text-sm">
            // L'alliance de la robustesse Laravel et de l'interactivité React.
          </p>
        </motion.div>

        <div className="space-y-8">
          {stackData.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-black/40 backdrop-blur-md border border-white/10 p-6 rounded-lg text-right hover:border-green-500/50 transition-colors duration-300 group"
            >
              <h3 className="text-green-400 font-mono text-sm tracking-widest mb-4 border-b border-white/10 pb-2 inline-block">
                // {group.category}
              </h3>
              
              <div className="flex flex-wrap justify-end gap-3">
                {group.items.map((item) => (
                  <span 
                    key={item.name} 
                    className={`
                      px-3 py-1 rounded border transition-all duration-300 cursor-default
                      ${item.highlight 
                        ? "bg-green-500/20 border-green-500 text-white font-bold text-lg shadow-[0_0_15px_rgba(34,197,94,0.3)]" 
                        : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/30"
                      }
                    `}
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  )
}