'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Zap, Trophy, Award } from 'lucide-react'
import TeamLogo from '@/components/stats/TeamLogo'

const statsBySeason = [
  { year: '2018', goals: 54, assists: 12, club: 'Real Madrid' },
  { year: '2019', goals: 28, assists: 10, club: 'Juventus' },
  { year: '2020', goals: 37, assists: 7, club: 'Juventus' },
  { year: '2021', goals: 47, assists: 7, club: 'Juventus / Man Utd' },
  { year: '2022', goals: 24, assists: 3, club: 'Man Utd' },
  { year: '2023', goals: 54, assists: 14, club: 'Al Nassr' },
]

const maxGoals = Math.max(...statsBySeason.map(s => s.goals))

export default function StatsChart() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section className="py-32 bg-black border-t border-white/5">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            Performance Analysis
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight">
            GOALS BY
            <br />
            <span className="text-primary">SEASON</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-6 gap-6 items-end">
          {statsBySeason.map((stat, index) => (
            <motion.div
              key={stat.year}
              initial={{ opacity: 0, height: 0 }}
              animate={isInView ? { opacity: 1, height: 'auto' } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group text-center"
            >
              <div className="mb-4 space-y-2">
                <div className="text-4xl md:text-5xl font-display font-black text-white group-hover:text-primary transition-colors">
                  {stat.goals}
                </div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.year}</div>
                <div className="flex items-center justify-center gap-2">
                  {stat.club.includes('/') ? (
                    <>
                      <TeamLogo teamName="Juventus" size={20} />
                      <TeamLogo teamName="Man Utd" size={20} />
                    </>
                  ) : (
                    <TeamLogo teamName={stat.club} size={24} />
                  )}
                  <div className="text-xs text-gray-500">{stat.club}</div>
                </div>
              </div>
              <div className="relative h-64 bg-white/5 border border-white/10 overflow-hidden">
                <motion.div
                  initial={{ height: 0 }}
                  animate={isInView ? { height: `${(stat.goals / maxGoals) * 100}%` } : {}}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary to-primary-light group-hover:from-primary-light group-hover:to-primary transition-all"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

