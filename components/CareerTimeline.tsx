'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import TeamLogo from '@/components/stats/TeamLogo'

const timeline = [
  {
    year: '1985',
    title: 'Birth',
    location: 'Funchal, Madeira',
    description: 'Born on February 5th, 1985 in Madeira, Portugal.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=90',
  },
  {
    year: '2003',
    title: 'Manchester United',
    location: 'Premier League',
    description: 'Joined Manchester United at 18. Won his first Ballon d\'Or in 2008.',
    achievements: ['3x Premier League', '1x Champions League', '1x Ballon d\'Or'],
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=90',
  },
  {
    year: '2009',
    title: 'Real Madrid',
    location: 'La Liga',
    description: 'World record transfer. Became Real Madrid\'s all-time top scorer with 450 goals.',
    achievements: ['2x La Liga', '4x Champions League', '4x Ballon d\'Or'],
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=90',
  },
  {
    year: '2018',
    title: 'Juventus',
    location: 'Serie A',
    description: 'Continued excellence in Serie A with multiple titles and records.',
    achievements: ['2x Serie A'],
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=90',
  },
  {
    year: '2021',
    title: 'Return to Manchester United',
    location: 'Premier League',
    description: 'Returned to Old Trafford where his journey to greatness began.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=90',
  },
  {
    year: '2023',
    title: 'Al Nassr',
    location: 'Saudi Pro League',
    description: 'Taking his legacy to new markets and inspiring millions worldwide.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=90',
  },
]

export default function CareerTimeline() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="career" className="py-32 bg-black">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            Career Journey
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white mb-6 tracking-tight">
            FROM MADEIRA
            <br />
            <span className="text-primary">TO LEGEND</span>
          </h2>
        </motion.div>

        <div className="space-y-32">
          {timeline.map((item, index) => {
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.8 }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  !isEven ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Image */}
                <motion.div
                  className={`relative aspect-[4/3] ${!isEven ? 'lg:col-start-2' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <div className="absolute top-6 left-6">
                    <div className="text-6xl md:text-7xl font-display font-black text-white/10">
                      {item.year}
                    </div>
                  </div>
                </motion.div>

                {/* Content */}
                <div className={`space-y-6 ${!isEven ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div>
                    <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-3">
                      {item.year}
                    </div>
                    <div className="flex items-center gap-4 mb-3">
                      {item.title !== 'Birth' && (
                        <TeamLogo teamName={item.title} size={56} />
                      )}
                      <h3 className="text-4xl md:text-5xl font-display font-black text-white tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                    <div className="text-gray-400 uppercase tracking-wider text-sm font-medium mb-4">
                      {item.location}
                    </div>
                    <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
                      {item.description}
                    </p>
                  </div>

                  {item.achievements && (
                    <div className="flex flex-wrap gap-3 pt-4">
                      {item.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="px-4 py-2 bg-white/5 border border-white/10 text-white text-xs font-medium uppercase tracking-wider"
                        >
                          {achievement}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
