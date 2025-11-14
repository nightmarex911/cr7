'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Target, Trophy, Star } from 'lucide-react'

const players = [
  { name: 'Cristiano Ronaldo', goals: 893, assists: 246, ballonDors: 5, ucl: 5 },
  { name: 'Lionel Messi', goals: 821, assists: 361, ballonDors: 8, ucl: 4 },
  { name: 'Pelé', goals: 757, assists: 200, ballonDors: 0, ucl: 0 },
  { name: 'Romário', goals: 755, assists: 0, ballonDors: 0, ucl: 0 },
]

export default function ComparisonTool() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [selectedPlayer, setSelectedPlayer] = useState(0)

  const cr7 = players[0]
  const comparison = players[selectedPlayer]

  const categories = [
    { label: 'Goals', cr7: cr7.goals, other: comparison.goals, icon: Target, color: 'text-primary' },
    { label: 'Assists', cr7: cr7.assists, other: comparison.assists, icon: Target, color: 'text-blue-400' },
    { label: 'Ballon d\'Or', cr7: cr7.ballonDors, other: comparison.ballonDors, icon: Star, color: 'text-gold' },
    { label: 'Champions League', cr7: cr7.ucl, other: comparison.ucl, icon: Trophy, color: 'text-gold' },
  ]

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-12"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Head-to-Head Comparison
        </h3>
        <p className="text-gray-400 mb-8 max-w-3xl leading-relaxed">
          Compare Cristiano Ronaldo with other legendary footballers.
        </p>

        {/* Player Selector */}
        <div className="flex flex-wrap gap-4 mb-12">
          {players.map((player, index) => (
            <button
              key={player.name}
              onClick={() => setSelectedPlayer(index)}
              className={`px-6 py-3 border font-semibold text-sm uppercase tracking-wider transition-all ${
                selectedPlayer === index
                  ? 'border-primary bg-primary/10 text-white'
                  : 'border-white/20 text-gray-400 hover:border-white/40 hover:text-white'
              }`}
            >
              {player.name}
            </button>
          ))}
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* CR7 Stats */}
          <div className="bg-dark-2 border border-primary/30 p-8">
            <div className="text-center mb-8">
              <div className="text-3xl font-display font-black text-primary mb-2">CR7</div>
              <div className="text-lg text-white font-semibold">Cristiano Ronaldo</div>
            </div>
            <div className="space-y-6">
              {categories.map((cat, index) => {
                const Icon = cat.icon
                return (
                  <div key={cat.label} className="space-y-2">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className={`w-5 h-5 ${cat.color}`} />
                      <span className="text-sm text-gray-400 uppercase tracking-wider">
                        {cat.label}
                      </span>
                    </div>
                    <div className={`text-3xl font-display font-black ${cat.color}`}>
                      {cat.cr7}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Comparison Player Stats */}
          <div className="bg-dark-2 border border-white/10 p-8">
            <div className="text-center mb-8">
              <div className="text-3xl font-display font-black text-white mb-2">
                {comparison.name.split(' ')[0]}
              </div>
              <div className="text-lg text-gray-400 font-semibold">
                {comparison.name}
              </div>
            </div>
            <div className="space-y-6">
              {categories.map((cat, index) => {
                const Icon = cat.icon
                const isBetter = cat.cr7 > cat.other
                return (
                  <div key={cat.label} className="space-y-2">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="w-5 h-5 text-gray-400" />
                      <span className="text-sm text-gray-400 uppercase tracking-wider">
                        {cat.label}
                      </span>
                    </div>
                    <div className="text-3xl font-display font-black text-white">
                      {cat.other}
                    </div>
                    {isBetter && (
                      <div className="text-xs text-primary uppercase tracking-wider">
                        CR7 leads by {cat.cr7 - cat.other}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Visual Comparison Bars */}
        <div className="space-y-6">
          {categories.map((cat, index) => {
            const Icon = cat.icon
            const maxValue = Math.max(cat.cr7, cat.other)
            const cr7Percent = (cat.cr7 / maxValue) * 100
            const otherPercent = (cat.other / maxValue) * 100

            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon className={`w-5 h-5 ${cat.color}`} />
                  <span className="text-sm text-white font-semibold uppercase tracking-tight">
                    {cat.label}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative h-12 bg-white/5 border border-primary/30 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${cr7Percent}%` } : {}}
                      transition={{ delay: index * 0.1 + 0.3, duration: 1.5, ease: 'easeOut' }}
                      className="absolute inset-y-0 left-0 bg-primary flex items-center justify-end pr-4"
                    >
                      <span className="text-white font-bold">{cat.cr7}</span>
                    </motion.div>
                  </div>
                  <div className="relative h-12 bg-white/5 border border-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${otherPercent}%` } : {}}
                      transition={{ delay: index * 0.1 + 0.5, duration: 1.5, ease: 'easeOut' }}
                      className="absolute inset-y-0 left-0 bg-white/30 flex items-center justify-end pr-4"
                    >
                      <span className="text-white font-bold">{cat.other}</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

