'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Target, Award } from 'lucide-react'
import TeamLogo from './TeamLogo'

const topSeasons = [
  { season: '2014-15', club: 'Real Madrid', goals: 61, assists: 21, matches: 54, trophies: ['None'] },
  { season: '2011-12', club: 'Real Madrid', goals: 60, assists: 15, matches: 55, trophies: ['La Liga'] },
  { season: '2015-16', club: 'Real Madrid', goals: 51, assists: 15, matches: 48, trophies: ['Champions League'] },
  { season: '2013-14', club: 'Real Madrid', goals: 51, assists: 14, matches: 47, trophies: ['Champions League', 'Copa del Rey'] },
  { season: '2012-13', club: 'Real Madrid', goals: 55, assists: 12, matches: 55, trophies: ['None'] },
  { season: '2016-17', club: 'Real Madrid', goals: 42, assists: 12, matches: 46, trophies: ['La Liga', 'Champions League'] },
  { season: '2007-08', club: 'Manchester United', goals: 42, assists: 8, matches: 49, trophies: ['Premier League', 'Champions League', 'Ballon d\'Or'] },
  { season: '2010-11', club: 'Real Madrid', goals: 53, assists: 18, matches: 54, trophies: ['Copa del Rey'] },
]

export default function SeasonStats() {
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
          Top Seasons
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          Best individual seasons ranked by goals scored. Showing peak performances throughout his career.
        </p>
      </motion.div>

      <div className="space-y-6">
        {topSeasons.map((season, index) => (
          <motion.div
            key={season.season}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.08, duration: 0.6 }}
            className="bg-dark-2 border border-white/10 p-8 hover:border-primary/50 transition-all"
          >
            <div className="grid md:grid-cols-6 gap-6 items-center">
              {/* Rank */}
              <div className="flex items-center gap-4">
                <div className="text-4xl font-display font-black text-primary/30">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="flex items-center gap-2">
                  <TeamLogo teamName={season.club} size={32} />
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{season.season}</div>
                    <div className="text-lg font-display font-bold text-white">{season.club}</div>
                  </div>
                </div>
              </div>

              {/* Goals */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-5 h-5 text-primary" />
                  <div className="text-3xl font-display font-black text-primary">{season.goals}</div>
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Goals</div>
              </div>

              {/* Assists */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-blue-400" />
                  <div className="text-3xl font-display font-black text-blue-400">{season.assists}</div>
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Assists</div>
              </div>

              {/* Matches */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-green-400" />
                  <div className="text-3xl font-display font-black text-green-400">{season.matches}</div>
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Matches</div>
              </div>

              {/* G/A Ratio */}
              <div>
                <div className="text-2xl font-display font-black text-gold mb-2">
                  {((season.goals + season.assists) / season.matches).toFixed(2)}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">G/A per Match</div>
              </div>

              {/* Trophies */}
              <div>
                {season.trophies[0] !== 'None' ? (
                  <div className="flex flex-wrap gap-2">
                    {season.trophies.map((trophy) => (
                      <span
                        key={trophy}
                        className="px-3 py-1 bg-gold/20 border border-gold/50 text-gold text-xs font-medium uppercase tracking-wider"
                      >
                        {trophy}
                      </span>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs text-gray-500 uppercase tracking-wider">No trophies</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
        className="mt-20 pt-20 border-t border-white/10"
      >
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: 'Most Goals Season', value: '61', subtext: '2014-15 (Real Madrid)' },
            { label: 'Most Assists Season', value: '21', subtext: '2014-15 (Real Madrid)' },
            { label: 'Best Goals/Game', value: '1.13', subtext: '2014-15 Season' },
            { label: 'Best G/A Ratio', value: '1.52', subtext: '2014-15 Season' },
          ].map((stat) => (
            <div key={stat.label} className="bg-dark-2 border border-white/10 p-6 text-center">
              <div className="text-4xl font-display font-black text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider mb-1">{stat.label}</div>
              <div className="text-xs text-gray-500">{stat.subtext}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

