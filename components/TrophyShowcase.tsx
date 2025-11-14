'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, Star, Award } from 'lucide-react'
import TeamLogo from '@/components/stats/TeamLogo'

const trophies = [
  { icon: Trophy, count: 5, title: 'BALLON D\'OR', years: '2008, 2013, 2014, 2016, 2017', color: 'text-accent' },
  { icon: Trophy, count: 5, title: 'CHAMPIONS LEAGUE', years: '2008, 2014, 2016, 2017, 2018', color: 'text-accent' },
  { icon: Star, count: 34, title: 'MAJOR TITLES', years: 'Clubs & National Team', color: 'text-primary' },
  { icon: Award, count: 1, title: 'EURO CHAMPION', years: '2016 - Portugal', color: 'text-accent' },
]

export default function TrophyShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="trophies" className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-dark-3 to-black">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="text-sm font-bold text-primary tracking-widest uppercase mb-4 block">TROPHY CABINET</span>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-champions mb-6 bg-gradient-to-r from-accent via-white to-accent bg-clip-text text-transparent">
            LEGENDARY
          </h2>
          <h3 className="text-4xl md:text-5xl font-champions text-primary">ACHIEVEMENTS</h3>
        </motion.div>

        {/* Trophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trophies.map((trophy, index) => {
            const Icon = trophy.icon
            return (
              <motion.div
                key={trophy.title}
                initial={{ opacity: 0, y: 100, rotateY: -90 }}
                animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ scale: 1.1, rotateY: 10, z: 50 }}
                className="relative bg-dark-2/90 backdrop-blur-xl border-2 border-accent/30 rounded-3xl p-8 text-center glow-gold group hover:border-accent transition-all"
              >
                {/* Trophy Shine Effect */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden">
                  <div className="absolute inset-0 trophy-shine opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Icon */}
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                  className="relative z-10 mb-6"
                >
                  <Icon className={`w-20 h-20 ${trophy.color} mx-auto glow-gold`} />
                </motion.div>

                {/* Count */}
                <div className={`text-6xl font-champions ${trophy.color} mb-4 relative z-10`}>
                  {trophy.count}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold uppercase tracking-wider mb-2 text-white relative z-10">
                  {trophy.title}
                </h3>

                {/* Years */}
                <div className="flex items-center justify-center gap-2 relative z-10">
                  {trophy.years.includes('Portugal') && (
                    <TeamLogo teamName="Portugal" size={20} />
                  )}
                  <p className="text-sm text-gray-400">{trophy.years}</p>
                </div>

                {/* Glow Effect */}
                <div className={`absolute inset-0 rounded-3xl ${trophy.color === 'text-accent' ? 'bg-accent/5' : 'bg-primary/5'} opacity-0 group-hover:opacity-100 transition-opacity blur-xl`} />
              </motion.div>
            )
          })}
        </div>

        {/* Celebration Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-20"
        >
          <p className="text-3xl md:text-4xl font-champions text-accent mb-4">
            THE MOST DECORATED FOOTBALLER
          </p>
          <p className="text-xl text-gray-400">
            In The History Of The Beautiful Game
          </p>
        </motion.div>
      </div>
    </section>
  )
}

