'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import TeamLogo from '@/components/stats/TeamLogo'

const achievements = [
  {
    title: 'Ballon d\'Or',
    count: 5,
    years: '2008, 2013, 2014, 2016, 2017',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=90',
  },
  {
    title: 'Champions League',
    count: 5,
    years: '2008, 2014, 2016, 2017, 2018',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=90',
  },
  {
    title: 'European Championship',
    count: 1,
    years: '2016 - Portugal',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=90',
  },
  {
    title: 'Major Titles',
    count: 34,
    years: 'Throughout Career',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=90',
  },
]

export default function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="achievements" className="py-32 bg-black border-t border-white/5">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            Major Achievements
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight">
            TROPHY
            <br />
            <span className="text-primary">CABINET</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -8 }}
              className="group relative aspect-[4/3] overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500"
            >
              <Image
                src={achievement.image}
                alt={achievement.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-6xl md:text-7xl font-display font-black text-white mb-2">
                  {achievement.count}
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                  {achievement.title}
                </h3>
                <div className="flex items-center gap-2">
                  {achievement.years.includes('Portugal') && (
                    <TeamLogo teamName="Portugal" size={24} />
                  )}
                  <p className="text-sm text-gray-400 uppercase tracking-wider">
                    {achievement.years}
                  </p>
                </div>
              </div>

              {/* Gold accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
