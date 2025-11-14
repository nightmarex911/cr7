'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const stats = [
  { value: 900, suffix: '+', label: 'Career Goals', description: 'All-time leading goalscorer' },
  { value: 250, suffix: '+', label: 'Assists', description: 'Creating opportunities' },
  { value: 34, suffix: '', label: 'Major Titles', description: 'Club & National Team' },
  { value: 5, suffix: '', label: 'Ballon d\'Or', description: 'World\'s best player' },
  { value: 5, suffix: '', label: 'Champions League', description: 'European dominance' },
  { value: 1200, suffix: '+', label: 'Professional Matches', description: 'Elite consistency' },
]

export default function Statistics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [counters, setCounters] = useState<Record<number, number>>({})

  useEffect(() => {
    if (!isInView) return

    stats.forEach((stat, index) => {
      const duration = 2500
      const increment = stat.value / (duration / 16)
      let current = 0

      const animate = () => {
        current += increment
        if (current < stat.value) {
          setCounters((prev) => ({ ...prev, [index]: Math.floor(current) }))
          requestAnimationFrame(animate)
        } else {
          setCounters((prev) => ({ ...prev, [index]: stat.value }))
        }
      }

      setTimeout(() => {
        animate()
      }, index * 150)
    })
  }, [isInView])

  return (
    <section id="stats" className="py-32 bg-black border-t border-white/5">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            By The Numbers
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight">
            STATISTICS
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const value = counters[index] ?? 0
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="border border-white/10 p-8 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="text-6xl md:text-7xl font-display font-black text-white mb-4 group-hover:text-primary transition-colors">
                  {value.toLocaleString()}{stat.suffix}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2 uppercase tracking-tight">
                  {stat.label}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
