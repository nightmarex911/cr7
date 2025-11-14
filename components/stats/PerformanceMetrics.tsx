'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Target, Award, TrendingUp } from 'lucide-react'

const metrics = {
  homeAway: {
    home: { goals: 523, matches: 620, ratio: 0.84 },
    away: { goals: 370, matches: 622, ratio: 0.59 },
  },
  byMatchType: {
    league: { goals: 495, matches: 801, ratio: 0.62 },
    championsLeague: { goals: 140, matches: 183, ratio: 0.76 },
    international: { goals: 130, matches: 206, ratio: 0.63 },
    cups: { goals: 128, matches: 152, ratio: 0.84 },
  },
  consistency: {
    goalsPerSeason: 42.4,
    assistsPerSeason: 11.7,
    matchesPerSeason: 56.7,
    bestSeason: '2014-15 (61 goals)',
    longestScoringStreak: '15 matches',
  },
  efficiency: {
    shotsPerGoal: 5.2,
    conversionRate: 19.2,
    penaltySuccess: 84.5,
    freeKickSuccess: 7.8,
  },
}

export default function PerformanceMetrics() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl space-y-20">
      {/* Home vs Away */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Home vs Away Performance
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { label: 'Home', data: metrics.homeAway.home, color: 'text-primary' },
            { label: 'Away', data: metrics.homeAway.away, color: 'text-blue-400' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-8"
            >
              <div className={`text-4xl font-display font-black ${stat.color} mb-2`}>
                {stat.label}
              </div>
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div>
                  <div className="text-3xl font-display font-black text-white mb-1">
                    {stat.data.goals}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Goals</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-black text-white mb-1">
                    {stat.data.matches}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Matches</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-black text-white mb-1">
                    {stat.data.ratio.toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wider">Ratio</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* By Match Type */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
        className="border-t border-white/10 pt-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Performance by Competition Type
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(metrics.byMatchType).map(([type, data], index) => (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-6"
            >
              <div className="text-sm text-gray-400 uppercase tracking-wider mb-4">
                {type.replace(/([A-Z])/g, ' $1').trim()}
              </div>
              <div className="text-3xl font-display font-black text-primary mb-2">
                {data.goals}
              </div>
              <div className="text-xs text-gray-500 mb-3">Goals</div>
              <div className="text-sm text-white mb-1">{data.matches} matches</div>
              <div className="text-xs text-gray-400">
                {data.ratio.toFixed(2)} goals/match
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Consistency Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
        className="border-t border-white/10 pt-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Consistency Metrics
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Goals/Season', value: metrics.consistency.goalsPerSeason.toFixed(1), icon: Target, color: 'text-primary' },
            { label: 'Assists/Season', value: metrics.consistency.assistsPerSeason.toFixed(1), icon: Award, color: 'text-blue-400' },
            { label: 'Matches/Season', value: metrics.consistency.matchesPerSeason.toFixed(1), icon: TrendingUp, color: 'text-green-400' },
            { label: 'Best Season', value: metrics.consistency.bestSeason, icon: Zap, color: 'text-gold' },
          ].map((metric, index) => {
            const Icon = metric.icon
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-dark-2 border border-white/10 p-6"
              >
                <Icon className={`w-8 h-8 ${metric.color} mb-4`} />
                <div className={`text-2xl font-display font-black ${metric.color} mb-2`}>
                  {metric.value}
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  {metric.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Efficiency Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
        className="border-t border-white/10 pt-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Efficiency Metrics
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Shots per Goal', value: metrics.efficiency.shotsPerGoal, unit: '', color: 'text-primary' },
            { label: 'Conversion Rate', value: metrics.efficiency.conversionRate, unit: '%', color: 'text-green-400' },
            { label: 'Penalty Success', value: metrics.efficiency.penaltySuccess, unit: '%', color: 'text-gold' },
            { label: 'Free Kick Success', value: metrics.efficiency.freeKickSuccess, unit: '%', color: 'text-blue-400' },
          ].map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-6 text-center"
            >
              <div className={`text-4xl font-display font-black ${metric.color} mb-2`}>
                {metric.value}{metric.unit}
              </div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

