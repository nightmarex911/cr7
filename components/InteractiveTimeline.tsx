'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { MapPin, Trophy, Calendar } from 'lucide-react'
import TeamLogo from '@/components/stats/TeamLogo'

const clubs = [
  {
    year: '2003-2009',
    name: 'Manchester United',
    country: 'England',
    achievements: ['3x Premier League', '1x Champions League', '1x Ballon d\'Or'],
    stats: { goals: 118, assists: 69, games: 292 },
    color: '#DC0000',
  },
  {
    year: '2009-2018',
    name: 'Real Madrid',
    country: 'Spain',
    achievements: ['2x La Liga', '4x Champions League', '4x Ballon d\'Or'],
    stats: { goals: 450, assists: 131, games: 438 },
    color: '#FFD700',
  },
  {
    year: '2018-2021',
    name: 'Juventus',
    country: 'Italy',
    achievements: ['2x Serie A', '1x Coppa Italia'],
    stats: { goals: 101, assists: 22, games: 134 },
    color: '#000000',
  },
  {
    year: '2021-2022',
    name: 'Manchester United',
    country: 'England',
    achievements: [],
    stats: { goals: 27, assists: 5, games: 54 },
    color: '#DC0000',
  },
  {
    year: '2023-Present',
    name: 'Al Nassr',
    country: 'Saudi Arabia',
    achievements: [],
    stats: { goals: 54, assists: 14, games: 60 },
    color: '#FFFF00',
  },
]

export default function InteractiveTimeline() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [hoveredClub, setHoveredClub] = useState<number | null>(null)

  return (
    <section className="py-32 bg-black border-t border-white/5">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            Club Career
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight">
            CLUB
            <br />
            <span className="text-primary">PERFORMANCE</span>
          </h2>
        </motion.div>

        <div className="space-y-8">
          {clubs.map((club, index) => (
            <motion.div
              key={club.name}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              onMouseEnter={() => setHoveredClub(index)}
              onMouseLeave={() => setHoveredClub(null)}
              className="relative group border-l-2 border-white/10 pl-8 pb-12 hover:border-primary transition-all"
            >
              <div
                className="absolute left-0 top-0 w-4 h-4 rounded-full -translate-x-[9px] transition-all"
                style={{
                  backgroundColor: hoveredClub === index ? club.color : '#DC2626',
                  boxShadow: hoveredClub === index ? `0 0 20px ${club.color}` : 'none',
                }}
              />

              <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span className="text-sm text-primary uppercase tracking-wider font-semibold">
                      {club.year}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <TeamLogo teamName={club.name} size={48} />
                    <h3 className="text-3xl md:text-4xl font-display font-black text-white">
                      {club.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm uppercase tracking-wider">{club.country}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Statistics</div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-2xl font-display font-black text-white">
                        {club.stats.goals}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Goals</div>
                    </div>
                    <div>
                      <div className="text-2xl font-display font-black text-white">
                        {club.stats.assists}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Assists</div>
                    </div>
                    <div>
                      <div className="text-2xl font-display font-black text-white">
                        {club.stats.games}
                      </div>
                      <div className="text-xs text-gray-500 uppercase tracking-wider">Games</div>
                    </div>
                  </div>
                </div>

                {club.achievements.length > 0 && (
                  <div className="space-y-4">
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-3">Achievements</div>
                    <div className="flex flex-wrap gap-2">
                      {club.achievements.map((achievement) => (
                        <span
                          key={achievement}
                          className="px-3 py-1 bg-white/5 border border-white/10 text-white text-xs font-medium uppercase tracking-wider"
                        >
                          <Trophy className="w-3 h-3 inline mr-1" />
                          {achievement}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

