'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const goalsByCompetition = [
  { competition: 'Champions League', goals: 140, color: '#F4D03F' },
  { competition: 'La Liga', goals: 311, color: '#DC2626' },
  { competition: 'Premier League', goals: 103, color: '#0066CC' },
  { competition: 'Serie A', goals: 81, color: '#000000' },
  { competition: 'International', goals: 130, color: '#006600' },
  { competition: 'Other', goals: 128, color: '#808080' },
]

const goalsByDecade = [
  { decade: '2000s', goals: 98, color: '#DC2626' },
  { decade: '2010s', goals: 558, color: '#F4D03F' },
  { decade: '2020s', goals: 237, color: '#DC2626' },
]

export default function DetailedCharts() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (isInView) {
      setTimeout(() => setAnimated(true), 300)
    }
  }, [isInView])

  const maxGoals = Math.max(...goalsByCompetition.map(c => c.goals))
  const maxDecade = Math.max(...goalsByDecade.map(d => d.goals))

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-12"
      >
        <h2 className="text-5xl md:text-6xl font-display font-black text-white mb-6 tracking-tight">
          Goals Breakdown
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          Visual breakdown of goals by competition and decade.
        </p>
      </motion.div>

      {/* Goals by Competition */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
        className="mb-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Goals by Competition
        </h3>
        <div className="space-y-6">
          {goalsByCompetition.map((comp, index) => (
            <div key={comp.competition} className="space-y-2">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-4">
                  <div
                    className="w-4 h-4"
                    style={{ backgroundColor: comp.color }}
                  />
                  <span className="text-lg font-semibold text-white uppercase tracking-tight">
                    {comp.competition}
                  </span>
                </div>
                <div className="text-2xl font-display font-black text-white">
                  {comp.goals}
                </div>
              </div>
              <div className="relative h-12 bg-white/5 border border-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={animated ? { width: `${(comp.goals / maxGoals) * 100}%` } : {}}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1.5, ease: 'easeOut' }}
                  className="absolute inset-y-0 left-0"
                  style={{ backgroundColor: comp.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Goals by Decade */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
        className="border-t border-white/10 pt-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Goals by Decade
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {goalsByDecade.map((decade, index) => (
            <div key={decade.decade} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-4 h-4"
                    style={{ backgroundColor: decade.color }}
                  />
                  <span className="text-lg font-display font-bold text-white">
                    {decade.decade}
                  </span>
                </div>
                <div className="text-3xl font-display font-black text-white">
                  {decade.goals}
                </div>
              </div>
              <div className="relative h-64 bg-white/5 border border-white/10 overflow-hidden">
                <motion.div
                  initial={{ height: 0 }}
                  animate={animated ? { height: `${(decade.goals / maxDecade) * 100}%` } : {}}
                  transition={{ delay: index * 0.2 + 0.5, duration: 1.5, ease: 'easeOut' }}
                  className="absolute bottom-0 left-0 right-0"
                  style={{ backgroundColor: decade.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

