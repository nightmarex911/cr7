'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Trophy, Calendar } from 'lucide-react'
import TeamLogo from './TeamLogo'

const clubStats = [
  {
    club: 'Sporting CP',
    country: 'Portugal',
    period: '2002-2003',
    matches: 31,
    goals: 5,
    assists: 6,
    trophies: [],
    color: '#006600',
  },
  {
    club: 'Manchester United',
    country: 'England',
    period: '2003-2009',
    matches: 292,
    goals: 118,
    assists: 69,
    trophies: ['3x Premier League', '1x Champions League', '1x FA Cup', '2x League Cup', '1x Club World Cup', '1x Ballon d\'Or'],
    color: '#DC0000',
  },
  {
    club: 'Real Madrid',
    country: 'Spain',
    period: '2009-2018',
    matches: 438,
    goals: 450,
    assists: 131,
    trophies: ['2x La Liga', '2x Copa del Rey', '4x Champions League', '2x Supercopa', '3x Club World Cup', '3x UEFA Super Cup', '4x Ballon d\'Or'],
    color: '#FFD700',
  },
  {
    club: 'Juventus',
    country: 'Italy',
    period: '2018-2021',
    matches: 134,
    goals: 101,
    assists: 22,
    trophies: ['2x Serie A', '2x Supercoppa Italiana', '1x Coppa Italia'],
    color: '#000000',
  },
  {
    club: 'Manchester United',
    country: 'England',
    period: '2021-2022',
    matches: 54,
    goals: 27,
    assists: 5,
    trophies: [],
    color: '#DC0000',
  },
  {
    club: 'Al Nassr',
    country: 'Saudi Arabia',
    period: '2023-Present',
    matches: 60,
    goals: 54,
    assists: 14,
    trophies: [],
    color: '#FFFF00',
  },
]

export default function ClubStats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-12"
      >
        <h2 className="text-5xl md:text-6xl font-display font-black text-white mb-6 tracking-tight">
          Club Career Statistics
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          Detailed statistics from each club in Cristiano Ronaldo's career. Goals, assists, and achievements broken down by club.
        </p>
      </motion.div>

      <div className="space-y-8">
        {clubStats.map((club, index) => (
          <motion.div
            key={club.club + club.period}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="bg-dark-2 border border-white/10 p-8 hover:border-primary/50 transition-all"
          >
            <div className="grid md:grid-cols-4 gap-8">
              {/* Club Info */}
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <TeamLogo teamName={club.club} size={48} />
                    <h3 className="text-2xl font-display font-black text-white uppercase tracking-tight">
                      {club.club}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                    <MapPin className="w-4 h-4" />
                    <span className="uppercase tracking-wider">{club.country}</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary text-sm">
                    <Calendar className="w-4 h-4" />
                    <span className="font-semibold">{club.period}</span>
                  </div>
                </div>
              </div>

              {/* Statistics */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-3xl font-display font-black text-primary mb-1">
                    {club.goals}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Goals</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-black text-blue-400 mb-1">
                    {club.assists}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Assists</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-black text-green-400 mb-1">
                    {club.matches}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Matches</div>
                </div>
              </div>

              {/* Goals per Match */}
              <div className="flex items-center">
                <div>
                  <div className="text-2xl font-display font-black text-white mb-1">
                    {(club.goals / club.matches).toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Goals/Match</div>
                </div>
              </div>

              {/* Trophies */}
              <div>
                {club.trophies.length > 0 && (
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <Trophy className="w-3 h-3" />
                      Achievements
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {club.trophies.map((trophy) => (
                        <span
                          key={trophy}
                          className="px-3 py-1 bg-white/5 border border-white/10 text-white text-xs font-medium uppercase tracking-wider"
                        >
                          {trophy}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Totals */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
        className="mt-20 pt-20 border-t border-white/10"
      >
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: 'Total Goals', value: clubStats.reduce((acc, club) => acc + club.goals, 0), color: 'text-primary' },
            { label: 'Total Assists', value: clubStats.reduce((acc, club) => acc + club.assists, 0), color: 'text-blue-400' },
            { label: 'Total Matches', value: clubStats.reduce((acc, club) => acc + club.matches, 0), color: 'text-green-400' },
            { label: 'Career Average', value: (clubStats.reduce((acc, club) => acc + club.goals, 0) / clubStats.reduce((acc, club) => acc + club.matches, 0)).toFixed(2), color: 'text-gold' },
          ].map((stat) => (
            <div key={stat.label} className="bg-dark-2 border border-white/10 p-6 text-center">
              <div className={`text-4xl font-display font-black ${stat.color} mb-2`}>
                {stat.value}{stat.label !== 'Career Average' && '+'}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

