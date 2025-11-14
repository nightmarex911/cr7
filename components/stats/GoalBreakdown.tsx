'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, Zap, Award, Footprints } from 'lucide-react'

const goalBreakdown = {
  total: 893,
  byCompetition: [
    { competition: 'Champions League', goals: 140, percentage: 15.7, color: '#F4D03F' },
    { competition: 'La Liga', goals: 311, percentage: 34.8, color: '#DC2626' },
    { competition: 'Premier League', goals: 103, percentage: 11.5, color: '#0066CC' },
    { competition: 'Serie A', goals: 81, percentage: 9.1, color: '#000000' },
    { competition: 'International', goals: 130, percentage: 14.6, color: '#006600' },
    { competition: 'Cup Competitions', goals: 128, percentage: 14.3, color: '#8B5CF6' },
  ],
  byBodyPart: [
    { part: 'Right Foot', goals: 542, percentage: 60.7, icon: Footprints },
    { part: 'Left Foot', goals: 186, percentage: 20.8, icon: Footprints },
    { part: 'Header', goals: 143, percentage: 16.0, icon: Target },
    { part: 'Other', goals: 22, percentage: 2.5, icon: Zap },
  ],
  specialGoals: [
    { type: 'Free Kicks', count: 58, percentage: 6.5 },
    { type: 'Penalties', count: 146, percentage: 16.3 },
    { type: 'Outside Box', count: 187, percentage: 20.9 },
    { type: 'Inside Box', count: 706, percentage: 79.1 },
  ],
  hatTricks: 62,
  braces: 143,
  solo: 89,
}

export default function GoalBreakdown() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl space-y-20">
      {/* Total Goals Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        className="text-center"
      >
        <div className="text-9xl md:text-[12rem] font-display font-black text-primary mb-4">
          {goalBreakdown.total}
        </div>
        <div className="text-2xl text-gray-400 uppercase tracking-wider">Total Career Goals</div>
      </motion.div>

      {/* Goals by Competition */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Goals by Competition
        </h3>
        <div className="space-y-6">
          {goalBreakdown.byCompetition.map((comp, index) => (
            <div key={comp.competition} className="space-y-2">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-4">
                  <div
                    className="w-4 h-4"
                    style={{ backgroundColor: comp.color }}
                  />
                  <span className="text-lg font-semibold text-white uppercase tracking-tight">
                    {comp.competition}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-display font-black text-white">
                    {comp.goals}
                  </div>
                  <div className="text-xs text-gray-500">{comp.percentage}%</div>
                </div>
              </div>
              <div className="relative h-8 bg-white/5 border border-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${comp.percentage}%` } : {}}
                  transition={{ delay: index * 0.1 + 0.3, duration: 1.5, ease: 'easeOut' }}
                  className="absolute inset-y-0 left-0"
                  style={{ backgroundColor: comp.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Goals by Body Part */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
        className="border-t border-white/10 pt-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Goals by Body Part
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {goalBreakdown.byBodyPart.map((part, index) => {
            const Icon = part.icon
            return (
              <motion.div
                key={part.part}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-dark-2 border border-white/10 p-6 text-center hover:border-primary/50 transition-all"
              >
                <Icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <div className="text-3xl font-display font-black text-primary mb-2">
                  {part.goals}
                </div>
                <div className="text-sm text-white font-semibold mb-1 uppercase tracking-tight">
                  {part.part}
                </div>
                <div className="text-xs text-gray-500">{part.percentage}%</div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Special Goals */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.7 }}
        className="border-t border-white/10 pt-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Special Goals
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {goalBreakdown.specialGoals.map((special, index) => (
            <motion.div
              key={special.type}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="bg-dark-2 border border-white/10 p-6 hover:border-primary/50 transition-all"
            >
              <div className="text-4xl font-display font-black text-primary mb-2">
                {special.count}
              </div>
              <div className="text-sm text-white font-semibold mb-1 uppercase tracking-tight">
                {special.type}
              </div>
              <div className="text-xs text-gray-500">{special.percentage}% of total</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Goal Records */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1 }}
        className="border-t border-white/10 pt-20"
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Goal Records
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: 'Hat-Tricks', value: goalBreakdown.hatTricks, icon: Target, color: 'text-primary' },
            { label: 'Braces', value: goalBreakdown.braces, icon: Zap, color: 'text-blue-400' },
            { label: 'Solo Goals', value: goalBreakdown.solo, icon: Award, color: 'text-gold' },
          ].map((record, index) => {
            const Icon = record.icon
            return (
              <motion.div
                key={record.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.1 + index * 0.1 }}
                className="bg-dark-2 border border-white/10 p-8 text-center hover:border-primary/50 transition-all"
              >
                <Icon className={`w-12 h-12 ${record.color} mx-auto mb-4`} />
                <div className={`text-5xl font-display font-black ${record.color} mb-2`}>
                  {record.value}
                </div>
                <div className="text-sm text-white font-semibold uppercase tracking-tight">
                  {record.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

