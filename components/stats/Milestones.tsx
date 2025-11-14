'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Target, Trophy } from 'lucide-react'

const milestones = [
  {
    year: '2002',
    age: 17,
    milestone: 'First Professional Goal',
    description: 'Scored his first professional goal for Sporting CP',
    competition: 'Primeira Liga',
  },
  {
    year: '2003',
    age: 18,
    milestone: 'Manchester United Debut',
    description: 'Made his debut for Manchester United',
    competition: 'Premier League',
  },
  {
    year: '2008',
    age: 23,
    milestone: 'First Ballon d\'Or',
    description: 'Won his first Ballon d\'Or award',
    competition: 'Individual Award',
  },
  {
    year: '2008',
    age: 23,
    milestone: 'First Champions League',
    description: 'Won Champions League with Manchester United',
    competition: 'UEFA Champions League',
  },
  {
    year: '2009',
    age: 24,
    milestone: '100th Career Goal',
    description: 'Reached 100 career goals',
    competition: 'All Competitions',
  },
  {
    year: '2013',
    age: 28,
    milestone: 'Second Ballon d\'Or',
    description: 'Won second Ballon d\'Or',
    competition: 'Individual Award',
  },
  {
    year: '2014',
    age: 29,
    milestone: '300th Goal',
    description: 'Scored 300th career goal',
    competition: 'All Competitions',
  },
  {
    year: '2014',
    age: 29,
    milestone: 'Third Ballon d\'Or',
    description: 'Won third Ballon d\'Or',
    competition: 'Individual Award',
  },
  {
    year: '2016',
    age: 31,
    milestone: 'Euro 2016 Winner',
    description: 'Led Portugal to European Championship victory',
    competition: 'Euro 2016',
  },
  {
    year: '2016',
    age: 31,
    milestone: 'Fourth Ballon d\'Or',
    description: 'Won fourth Ballon d\'Or',
    competition: 'Individual Award',
  },
  {
    year: '2017',
    age: 32,
    milestone: '500th Goal',
    description: 'Scored 500th career goal',
    competition: 'All Competitions',
  },
  {
    year: '2017',
    age: 32,
    milestone: 'Fifth Ballon d\'Or',
    description: 'Won fifth Ballon d\'Or',
    competition: 'Individual Award',
  },
  {
    year: '2018',
    age: 33,
    milestone: '600th Goal',
    description: 'Scored 600th career goal',
    competition: 'All Competitions',
  },
  {
    year: '2019',
    age: 34,
    milestone: '700th Goal',
    description: 'Scored 700th career goal',
    competition: 'All Competitions',
  },
  {
    year: '2021',
    age: 36,
    milestone: '800th Goal',
    description: 'Scored 800th career goal',
    competition: 'All Competitions',
  },
  {
    year: '2022',
    age: 37,
    milestone: '900th Goal',
    description: 'Scored 900th career goal',
    competition: 'All Competitions',
  },
  {
    year: '2022',
    age: 37,
    milestone: '130 International Goals',
    description: 'Became all-time leading international goalscorer',
    competition: 'International',
  },
]

export default function Milestones() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="mb-12"
      >
        <h3 className="text-5xl md:text-6xl font-display font-black text-white mb-6 tracking-tight">
          Career Milestones
        </h3>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          Key moments and achievements throughout his legendary career.
        </p>
      </motion.div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-white/10 hidden md:block" />

        {/* Milestones */}
        <div className="space-y-12">
          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year + milestone.milestone}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              className="relative pl-20 md:pl-24"
            >
              {/* Marker */}
              <div className="absolute left-0 top-0 w-16 h-16 bg-primary rounded-full border-4 border-black flex items-center justify-center z-10">
                <div className="text-xs font-display font-black text-white text-center leading-tight">
                  {milestone.year.split('').slice(2).join('')}
                </div>
              </div>

              {/* Content */}
              <div className="bg-dark-2 border border-white/10 p-6 hover:border-primary/50 transition-all">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-sm text-primary font-semibold uppercase tracking-wider">
                        {milestone.year} • Age {milestone.age}
                      </span>
                    </div>
                    <h4 className="text-2xl font-display font-black text-white mb-2 uppercase tracking-tight">
                      {milestone.milestone}
                    </h4>
                    <p className="text-gray-300 leading-relaxed mb-3">
                      {milestone.description}
                    </p>
                  </div>
                  {milestone.milestone.includes('Goal') && (
                    <Target className="w-8 h-8 text-primary flex-shrink-0" />
                  )}
                  {milestone.milestone.includes('Ballon') && (
                    <Trophy className="w-8 h-8 text-gold flex-shrink-0" />
                  )}
                  {milestone.milestone.includes('Winner') && (
                    <Trophy className="w-8 h-8 text-gold flex-shrink-0" />
                  )}
                </div>
                <div className="px-3 py-1 bg-white/5 border border-white/10 inline-block">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">
                    {milestone.competition}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

