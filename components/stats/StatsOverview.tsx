'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Trophy, Target, Award, Users, Calendar, Star } from 'lucide-react'
import TeamLogo from './TeamLogo'

const careerStats = {
  totalGoals: 893,
  totalAssists: 246,
  totalMatches: 1242,
  totalTitles: 34,
  ballonDors: 5,
  championsLeagues: 5,
  premierLeagues: 3,
  laLigas: 2,
  serieAs: 2,
  euros: 1,
  nationsLeagues: 1,
  careerSpan: '2002-2024',
  clubsPlayed: 5,
  nationalTeamApps: 206,
  nationalTeamGoals: 130,
}

const statCards = [
  {
    icon: Target,
    value: careerStats.totalGoals,
    suffix: '+',
    label: 'Career Goals',
    description: 'Official goals in all competitions',
    color: 'text-primary',
  },
  {
    icon: Award,
    value: careerStats.totalAssists,
    suffix: '+',
    label: 'Assists',
    description: 'Goal assists provided',
    color: 'text-blue-400',
  },
  {
    icon: Calendar,
    value: careerStats.totalMatches,
    suffix: '',
    label: 'Matches Played',
    description: 'Professional matches',
    color: 'text-green-400',
  },
  {
    icon: Trophy,
    value: careerStats.totalTitles,
    suffix: '',
    label: 'Major Titles',
    description: 'Club & National Team',
    color: 'text-gold',
  },
  {
    icon: Star,
    value: careerStats.ballonDors,
    suffix: '',
    label: 'Ballon d\'Or',
    description: 'World\'s best player',
    color: 'text-gold',
  },
  {
    icon: Trophy,
    value: careerStats.championsLeagues,
    suffix: '',
    label: 'Champions League',
    description: 'UEFA Champions League titles',
    color: 'text-gold',
  },
]

export default function StatsOverview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [counters, setCounters] = useState<Record<number, number>>({})

  useEffect(() => {
    if (!isInView) return

    statCards.forEach((stat, index) => {
      const duration = 2500
      const increment = stat.value / (duration / 16)
      let current = 0

      const animate = () => {
        current += increment
        if (current < stat.value) {
          setCounters((prev) => ({ ...prev, [index]: Math.floor(current) }))
          requestAnimationFrame(animate)
        } else {
          setCounters((prev) => ({ ...prev, [index]: stat.value }))
        }
      }

      setTimeout(() => {
        animate()
      }, index * 150)
    })
  }, [isInView])

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
      {/* Career Summary */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-20"
      >
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-dark-2 border border-white/10 p-8">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Career Span</div>
            <div className="text-3xl font-display font-black text-white">{careerStats.careerSpan}</div>
            <div className="text-sm text-gray-400 mt-2">22 years at elite level</div>
          </div>
          <div className="bg-dark-2 border border-white/10 p-8">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Clubs</div>
            <div className="text-3xl font-display font-black text-white">{careerStats.clubsPlayed}</div>
            <div className="text-sm text-gray-400 mt-2">Different clubs</div>
          </div>
          <div className="bg-dark-2 border border-white/10 p-8">
            <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">National Team</div>
            <div className="text-3xl font-display font-black text-white">{careerStats.nationalTeamApps}</div>
            <div className="text-sm text-gray-400 mt-2">Caps | {careerStats.nationalTeamGoals} Goals</div>
          </div>
        </div>

        {/* Main Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon
            const value = counters[index] ?? 0

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-dark-2 border border-white/10 p-8 hover:border-primary/50 transition-all"
              >
                <Icon className={`w-10 h-10 ${stat.color} mb-4`} />
                <div className={`text-5xl md:text-6xl font-display font-black ${stat.color} mb-2`}>
                  {value.toLocaleString()}{stat.suffix}
                </div>
                <h3 className="text-xl font-display font-bold text-white mb-2 uppercase tracking-tight">
                  {stat.label}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">{stat.description}</p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* League Titles Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
        className="border-t border-white/10 pt-20"
      >
        <h2 className="text-5xl md:text-6xl font-display font-black text-white mb-12 tracking-tight">
          League Titles
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { league: 'Premier League', count: careerStats.premierLeagues, clubs: 'Manchester United' },
            { league: 'La Liga', count: careerStats.laLigas, clubs: 'Real Madrid' },
            { league: 'Serie A', count: careerStats.serieAs, clubs: 'Juventus' },
            { league: 'Saudi Pro League', count: 1, clubs: 'Al Nassr' },
          ].map((item) => (
            <div key={item.league} className="bg-dark-2 border border-white/10 p-6">
              <div className="text-4xl font-display font-black text-primary mb-2">{item.count}</div>
              <h3 className="text-lg font-semibold text-white mb-3 uppercase tracking-tight">
                {item.league}
              </h3>
              <div className="flex items-center gap-2">
                <TeamLogo teamName={item.clubs} size={32} />
                <p className="text-sm text-gray-400">{item.clubs}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

