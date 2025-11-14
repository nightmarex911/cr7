'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const moments = [
  {
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=90',
    title: 'Champions League Final 2018',
    year: '2018',
  },
  {
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=90',
    title: '5th Ballon d\'Or',
    year: '2017',
  },
  {
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=90',
    title: 'Euro 2016 Victory',
    year: '2016',
  },
  {
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=90',
    title: 'The Bicycle Kick',
    year: '2018',
  },
  {
    image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=90',
    title: 'Free Kick Master',
    year: 'All Time',
  },
  {
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=90',
    title: '900 Goals Milestone',
    year: '2023',
  },
]

export default function LegendSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="gallery" className="py-32 bg-black border-t border-white/5">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            Legendary Moments
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight">
            UNFORGETTABLE
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {moments.map((moment, index) => (
            <motion.div
              key={moment.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="group relative aspect-[4/3] overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500"
            >
              <Image
                src={moment.image}
                alt={moment.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="text-xs text-primary uppercase tracking-wider font-semibold mb-2">
                  {moment.year}
                </div>
                <h3 className="text-xl font-display font-bold text-white">
                  {moment.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
