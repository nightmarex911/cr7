'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, Star, Award } from 'lucide-react'
import TeamLogo from './TeamLogo'

const achievements = {
  ballonDors: [
    { year: 2008, club: 'Manchester United', age: 23 },
    { year: 2013, club: 'Real Madrid', age: 28 },
    { year: 2014, club: 'Real Madrid', age: 29 },
    { year: 2016, club: 'Real Madrid', age: 31 },
    { year: 2017, club: 'Real Madrid', age: 32 },
  ],
  championsLeagues: [
    { year: 2008, club: 'Manchester United', goals: 8 },
    { year: 2014, club: 'Real Madrid', goals: 17 },
    { year: 2016, club: 'Real Madrid', goals: 16 },
    { year: 2017, club: 'Real Madrid', goals: 12 },
    { year: 2018, club: 'Real Madrid', goals: 15 },
  ],
  leagueTitles: [
    { league: 'Premier League', years: [2007, 2008, 2009], club: 'Manchester United' },
    { league: 'La Liga', years: [2012, 2017], club: 'Real Madrid' },
    { league: 'Serie A', years: [2019, 2020], club: 'Juventus' },
    { league: 'Saudi Pro League', years: [2023], club: 'Al Nassr' },
  ],
  majorTournaments: [
    { tournament: 'Euro 2016', result: 'Winner', goals: 3, assists: 2 },
    { tournament: 'Nations League 2019', result: 'Winner', goals: 3, assists: 0 },
    { tournament: 'Euro 2004', result: 'Runner-up', goals: 2, assists: 2 },
  ],
}

export default function AchievementsBreakdown() {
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
          Detailed Achievements
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          Complete breakdown of all major achievements, awards, and titles won throughout his career.
        </p>
      </motion.div>

      {/* Ballon d'Or */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1 }}
        className="mb-20"
      >
        <div className="flex items-center gap-4 mb-8">
          <Star className="w-8 h-8 text-gold" />
          <h3 className="text-3xl font-display font-black text-white uppercase tracking-tight">
            Ballon d'Or Awards
          </h3>
          <span className="text-3xl font-display font-black text-gold">(5)</span>
        </div>
        <div className="grid md:grid-cols-5 gap-4">
          {achievements.ballonDors.map((award, index) => (
            <motion.div
              key={award.year}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-6 text-center hover:border-gold/50 transition-all"
            >
              <div className="text-4xl font-display font-black text-gold mb-2">{award.year}</div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <TeamLogo teamName={award.club} size={24} />
                <div className="text-sm text-white font-semibold uppercase tracking-tight">
                  {award.club}
                </div>
              </div>
              <div className="text-xs text-gray-400">Age {award.age}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Champions League */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3 }}
        className="mb-20 border-t border-white/10 pt-20"
      >
        <div className="flex items-center gap-4 mb-8">
          <Trophy className="w-8 h-8 text-gold" />
          <h3 className="text-3xl font-display font-black text-white uppercase tracking-tight">
            Champions League Titles
          </h3>
          <span className="text-3xl font-display font-black text-gold">(5)</span>
        </div>
        <div className="space-y-4">
          {achievements.championsLeagues.map((ucl, index) => (
            <motion.div
              key={ucl.year}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-6 hover:border-gold/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TeamLogo teamName={ucl.club} size={40} />
                  <div>
                    <div className="text-2xl font-display font-black text-white mb-1">
                      {ucl.year} - {ucl.club}
                    </div>
                    <div className="text-sm text-gray-400">Champions League Winner</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-display font-black text-primary">{ucl.goals}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Goals</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* League Titles */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
        className="mb-20 border-t border-white/10 pt-20"
      >
        <div className="flex items-center gap-4 mb-8">
          <Award className="w-8 h-8 text-primary" />
          <h3 className="text-3xl font-display font-black text-white uppercase tracking-tight">
            League Titles
          </h3>
          <span className="text-3xl font-display font-black text-primary">
            ({achievements.leagueTitles.reduce((acc, league) => acc + league.years.length, 0)})
          </span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.leagueTitles.map((league, index) => (
            <motion.div
              key={league.league}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-6"
            >
              <div className="text-2xl font-display font-black text-white mb-3 uppercase tracking-tight">
                {league.league}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <TeamLogo teamName={league.club} size={32} />
                <span className="text-sm text-gray-400">{league.club}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {league.years.map((year) => (
                  <span
                    key={year}
                    className="px-3 py-1 bg-primary/20 border border-primary/50 text-primary text-xs font-semibold uppercase tracking-wider"
                  >
                    {year}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Major Tournaments */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.9 }}
        className="border-t border-white/10 pt-20"
      >
        <div className="flex items-center gap-4 mb-8">
          <Trophy className="w-8 h-8 text-gold" />
          <h3 className="text-3xl font-display font-black text-white uppercase tracking-tight">
            Major Tournaments
          </h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {achievements.majorTournaments.map((tournament, index) => (
            <motion.div
              key={tournament.tournament}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1 + index * 0.1 }}
              className={`bg-dark-2 border p-6 ${
                tournament.result === 'Winner'
                  ? 'border-gold/50 bg-gold/5'
                  : 'border-white/10'
              }`}
            >
              <div className="text-xl font-display font-black text-white mb-3 uppercase tracking-tight">
                {tournament.tournament}
              </div>
              <div className={`text-2xl font-display font-black mb-4 ${
                tournament.result === 'Winner' ? 'text-gold' : 'text-gray-400'
              }`}>
                {tournament.result}
              </div>
              <div className="flex gap-4 text-sm">
                <div>
                  <div className="text-primary font-bold">{tournament.goals}</div>
                  <div className="text-gray-500 uppercase tracking-wider text-xs">Goals</div>
                </div>
                <div>
                  <div className="text-blue-400 font-bold">{tournament.assists}</div>
                  <div className="text-gray-500 uppercase tracking-wider text-xs">Assists</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

