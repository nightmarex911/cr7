'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Flag, Trophy, Target, Calendar } from 'lucide-react'
import TeamLogo from './TeamLogo'

const nationalTeamStats = {
  country: 'Portugal',
  caps: 206,
  goals: 130,
  assists: 49,
  debut: 'August 20, 2003',
  firstGoal: 'June 12, 2004',
  majorTournaments: 11,
  tournamentGoals: 23,
}

const tournaments = [
  { year: '2004', name: 'Euro 2004', goals: 2, assists: 2, result: 'Runner-up' },
  { year: '2006', name: 'World Cup 2006', goals: 1, assists: 0, result: '4th Place' },
  { year: '2008', name: 'Euro 2008', goals: 1, assists: 1, result: 'Quarter-finals' },
  { year: '2010', name: 'World Cup 2010', goals: 1, assists: 1, result: 'Round of 16' },
  { year: '2012', name: 'Euro 2012', goals: 3, assists: 0, result: 'Semi-finals' },
  { year: '2014', name: 'World Cup 2014', goals: 1, assists: 1, result: 'Group Stage' },
  { year: '2016', name: 'Euro 2016', goals: 3, assists: 2, result: 'Winner' },
  { year: '2018', name: 'World Cup 2018', goals: 4, assists: 0, result: 'Round of 16' },
  { year: '2019', name: 'Nations League 2019', goals: 3, assists: 0, result: 'Winner' },
  { year: '2021', name: 'Euro 2021', goals: 5, assists: 1, result: 'Round of 16' },
  { year: '2022', name: 'World Cup 2022', goals: 1, assists: 0, result: 'Quarter-finals' },
]

const records = [
  'Most goals in international football (130)',
  'Most caps for Portugal (206)',
  'Most goals at European Championships (14)',
  'Only player to score in 5 World Cups',
  'Most international hat-tricks (10)',
  'Most goals in UEFA European Championship qualifying (31)',
]

export default function NationalTeamStats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-12"
      >
        <div className="flex items-center gap-4 mb-6">
          <TeamLogo teamName="Portugal" size={64} />
          <h2 className="text-5xl md:text-6xl font-display font-black text-white tracking-tight">
            Portugal National Team
          </h2>
        </div>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          Cristiano Ronaldo's international career with Portugal. All-time leading goalscorer in international football.
        </p>
      </motion.div>

      {/* Main Stats */}
      <div className="grid md:grid-cols-4 gap-6 mb-20">
        {[
          { icon: Flag, label: 'Caps', value: nationalTeamStats.caps, color: 'text-primary' },
          { icon: Target, label: 'Goals', value: nationalTeamStats.goals, color: 'text-primary' },
          { icon: Trophy, label: 'Assists', value: nationalTeamStats.assists, color: 'text-blue-400' },
          { icon: Calendar, label: 'Goals/Game', value: (nationalTeamStats.goals / nationalTeamStats.caps).toFixed(2), color: 'text-gold' },
        ].map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-8 text-center"
            >
              <Icon className={`w-10 h-10 ${stat.color} mx-auto mb-4`} />
              <div className={`text-4xl font-display font-black ${stat.color} mb-2`}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Tournament Performance */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3 }}
        className="mb-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Tournament Performance
        </h3>
        <div className="space-y-4">
          {tournaments.map((tournament, index) => (
            <motion.div
              key={tournament.year}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="bg-dark-2 border border-white/10 p-6 hover:border-primary/50 transition-all"
            >
              <div className="grid md:grid-cols-5 gap-4 items-center">
                <div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{tournament.year}</div>
                  <div className="text-lg font-display font-bold text-white">{tournament.name}</div>
                </div>
                <div>
                  <div className="text-2xl font-display font-black text-primary">{tournament.goals}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Goals</div>
                </div>
                <div>
                  <div className="text-2xl font-display font-black text-blue-400">{tournament.assists}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Assists</div>
                </div>
                <div>
                  <div className="text-2xl font-display font-black text-green-400">{tournament.goals + tournament.assists}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">G/A</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-white uppercase tracking-tight">
                    {tournament.result}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Records */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8 }}
        className="border-t border-white/10 pt-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          International Records
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {records.map((record, index) => (
            <motion.div
              key={record}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 + index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-6 flex items-start gap-4"
            >
              <Trophy className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
              <div className="text-gray-300 leading-relaxed">{record}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

