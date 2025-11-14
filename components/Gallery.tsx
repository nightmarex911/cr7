'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import TeamLogo from '@/components/stats/TeamLogo'

const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
    title: 'Champions League Final',
    subtitle: '2018 - Real Madrid',
  },
  {
    src: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80',
    title: 'Ballon d\'Or 2017',
    subtitle: '5. Ballon d\'Or ödülü',
  },
  {
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    title: 'Euro 2016',
    subtitle: 'Portekiz Avrupa Şampiyonu',
  },
  {
    src: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80',
    title: 'Bicycle Kick',
    subtitle: 'Juventus vs Real Madrid',
  },
  {
    src: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=80',
    title: 'Free Kick Master',
    subtitle: 'Set piece uzmanı',
  },
  {
    src: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80',
    title: 'Manchester United',
    subtitle: 'Efsanevi dönüş',
  },
]

export default function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="gallery" className="section bg-dark py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-sm font-bold text-primary tracking-widest uppercase mb-4 block">04</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black font-display mb-4">Galeri</h2>
          <p className="text-xl text-gray-400">Unutulmaz Anlar</p>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-primary/20 hover:border-primary/50 transition-all cursor-pointer"
            >
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <div className="flex items-center gap-2">
                    {item.subtitle.includes('Real Madrid') && <TeamLogo teamName="Real Madrid" size={20} />}
                    {item.subtitle.includes('Juventus') && <TeamLogo teamName="Juventus" size={20} />}
                    {item.subtitle.includes('Manchester United') && <TeamLogo teamName="Manchester United" size={20} />}
                    {item.subtitle.includes('Portugal') && <TeamLogo teamName="Portugal" size={20} />}
                    <p className="text-gray-300">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

