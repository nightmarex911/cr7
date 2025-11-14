'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Play, X } from 'lucide-react'

const videos = [
  {
    id: 'bZ6Rw9hZvWs', // CR7 Best Goals compilation
    title: 'Best Goals',
    thumbnail: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=90',
    duration: '10:30',
  },
  {
    id: 'yXWw0_UfSFg', // Champions League Highlights
    title: 'Champions League Highlights',
    thumbnail: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=90',
    duration: '8:45',
  },
  {
    id: 'fJ9rUzIMcZQ', // Ballon d'Or Moments
    title: 'Ballon d\'Or Moments',
    thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=90',
    duration: '12:15',
  },
]

export default function VideoSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  return (
    <section className="py-32 bg-black border-t border-white/5">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            Video Gallery
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight">
            WATCH THE
            <br />
            <span className="text-primary">LEGEND</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedVideo(video.id)}
              className="group relative aspect-video overflow-hidden border border-white/10 hover:border-primary/50 transition-all cursor-pointer"
            >
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={24} className="text-white ml-1" fill="white" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-lg font-display font-bold text-white mb-1">{video.title}</h3>
                <p className="text-xs text-gray-400 uppercase tracking-wider">{video.duration}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Modal */}
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="relative w-full max-w-5xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary transition-colors"
              >
                <X size={24} />
              </button>
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

