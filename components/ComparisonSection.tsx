'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Trophy, Star, Award } from 'lucide-react'

const comparison = [
  { icon: Target, label: 'Goals', cr7: 900, average: 400, unit: '+' },
  { icon: Trophy, label: 'Ballon d\'Or', cr7: 5, average: 1, unit: '' },
  { icon: Star, label: 'Champions League', cr7: 5, average: 1, unit: '' },
  { icon: Award, label: 'Major Titles', cr7: 34, average: 12, unit: '' },
]

export default function ComparisonSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className="py-32 bg-black border-t border-white/5">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            Legendary Status
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight mb-6">
            BEYOND
            <br />
            <span className="text-primary">COMPARE</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Statistics that place CR7 in a league of his own
          </p>
        </motion.div>

        <div className="space-y-8">
          {comparison.map((item, index) => {
            const Icon = item.icon
            const cr7Percentage = 100
            const averagePercentage = (item.average / item.cr7) * 100

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-4">
                    <Icon className="w-6 h-6 text-primary" />
                    <span className="text-lg font-semibold text-white uppercase tracking-tight">
                      {item.label}
                    </span>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-display font-black text-primary">
                      {item.cr7}{item.unit}
                    </div>
                    <div className="text-xs text-gray-500">CR7</div>
                  </div>
                </div>

                <div className="relative h-12 bg-white/5 border border-white/10 overflow-hidden">
                  {/* CR7 Bar */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${cr7Percentage}%` } : {}}
                    transition={{ delay: index * 0.1 + 0.3, duration: 1.5, ease: 'easeOut' }}
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-primary-light"
                  />
                  
                  {/* Average Bar */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${averagePercentage}%` } : {}}
                    transition={{ delay: index * 0.1 + 0.5, duration: 1.5, ease: 'easeOut' }}
                    className="absolute inset-y-0 left-0 bg-white/20"
                  />

                  {/* Average Label */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    Average: {item.average}{item.unit}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

