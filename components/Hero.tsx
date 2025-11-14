'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Play } from 'lucide-react'

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 600], [1, 0])
  const scale = useTransform(scrollY, [0, 600], [1, 0.95])

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
      {/* Full Width Hero Image */}
      <motion.div 
        style={{ opacity, scale }}
        className="absolute inset-0 z-0"
      >
        <div className="relative w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1920&q=90"
            alt="Cristiano Ronaldo"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/80" />
        </div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 w-full container mx-auto px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="max-w-4xl py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={mounted ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Badge */}
            <div className="inline-block">
              <span className="px-4 py-1.5 bg-primary/20 border border-primary/40 text-primary text-xs font-semibold tracking-[0.2em] uppercase">
                #7
              </span>
            </div>

            {/* Title */}
            <div className="space-y-4">
              <h1 className="text-7xl md:text-8xl lg:text-9xl xl:text-[12rem] font-display font-black leading-[0.9] tracking-tight">
                <span className="block text-white">CRISTIANO</span>
                <span className="block text-primary">RONALDO</span>
              </h1>
              
              <div className="h-px w-24 bg-primary" />
              
              <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl leading-relaxed">
                Five Ballon d'Or awards. Five Champions League titles. 900+ career goals. 
                The greatest footballer of all time.
              </p>
            </div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-8 pt-4"
            >
              {[
                { number: '900+', label: 'Goals' },
                { number: '5', label: 'Ballon d\'Or' },
                { number: '34', label: 'Titles' },
              ].map((stat, i) => (
                <div key={stat.label} className="group">
                  <div className="text-5xl md:text-6xl font-display font-black text-white mb-1 group-hover:text-primary transition-colors">
                    {stat.number}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={mounted ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4 pt-8"
            >
              <a
                href="#career"
                className="group px-8 py-4 bg-white text-black hover:bg-primary hover:text-white transition-all duration-300 font-semibold text-sm uppercase tracking-wider flex items-center gap-2"
              >
                Explore Career
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://www.youtube.com/results?search_query=cristiano+ronaldo+highlights"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-white/20 hover:border-white hover:bg-white/5 transition-all duration-300 font-semibold text-sm uppercase tracking-wider flex items-center gap-2"
              >
                <Play size={18} />
                Highlights
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-10 bg-gradient-to-b from-white to-transparent"
        />
      </motion.div>
    </section>
  )
}
