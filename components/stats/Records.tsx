'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy, Target, Award, Star, Zap } from 'lucide-react'

const records = [
  {
    category: 'Goals',
    items: [
      'All-time leading goalscorer in men\'s international football (130 goals)',
      'Most goals in UEFA Champions League history (140 goals)',
      'Most goals in Champions League knockout stages (67 goals)',
      'Most goals in a single Champions League season (17 goals - 2013-14)',
      'Only player to score in 5 World Cups',
      'Most goals at European Championships (14 goals)',
      'Most international hat-tricks (10)',
      'Oldest player to score a World Cup hat-trick (33 years, 130 days)',
    ],
    icon: Target,
    color: 'text-primary',
  },
  {
    category: 'Champions League',
    items: [
      'Most Champions League titles (5) - shared record',
      'Most Champions League goals (140)',
      'Most Champions League assists (42)',
      'Most consecutive Champions League seasons scoring (11)',
      'Most Champions League goals in a calendar year (19 in 2017)',
      'Only player to score in 3 Champions League finals',
      'Fastest Champions League hat-trick (20 minutes)',
    ],
    icon: Trophy,
    color: 'text-gold',
  },
  {
    category: 'Awards',
    items: [
      'Most Ballon d\'Or awards won (5)',
      'Most UEFA Best Player awards (4)',
      'Most European Golden Shoe awards (4)',
      'Most FIFA Puskás Award nominations (3)',
      'Most appearances in FIFPro World XI (14)',
      'Most goals in a calendar year at club level (69 goals in 2013)',
      'Most hat-tricks in La Liga history (34)',
    ],
    icon: Star,
    color: 'text-gold',
  },
  {
    category: 'Achievements',
    items: [
      'Only player to win league titles in England, Spain, and Italy',
      'Only player to score 50+ goals in 6 consecutive seasons',
      'Most goals scored in all competitions in a season (61 in 2014-15)',
      'Fastest player to reach 100 Champions League goals',
      'Only player to score 450+ goals for a single club (Real Madrid)',
      'Oldest player to score 50+ goals in a calendar year (33 years)',
      'Most goals in El Clásico history (18 goals)',
    ],
    icon: Award,
    color: 'text-primary',
  },
  {
    category: 'International',
    items: [
      'Portugal\'s all-time top scorer (130 goals)',
      'Portugal\'s most capped player (206 caps)',
      'Most goals at UEFA European Championship (14 goals)',
      'Only player to score in 11 consecutive major tournaments',
      'Most goals in European Championship qualifying (31 goals)',
      'Oldest player to score in a World Cup final tournament',
      'Most international goals scored in a calendar year (25 in 2019)',
    ],
    icon: Zap,
    color: 'text-blue-400',
  },
]

export default function Records() {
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
          Records & Achievements
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          Comprehensive list of records held by Cristiano Ronaldo. Many of these records may never be broken.
        </p>
      </motion.div>

      <div className="space-y-12">
        {records.map((category, categoryIndex) => {
          const Icon = category.icon
          return (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: categoryIndex * 0.1 }}
              className="border-t border-white/10 pt-12"
            >
              <div className="flex items-center gap-4 mb-8">
                <Icon className={`w-8 h-8 ${category.color}`} />
                <h3 className="text-3xl font-display font-black text-white uppercase tracking-tight">
                  {category.category}
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: categoryIndex * 0.1 + itemIndex * 0.05 }}
                    className="bg-dark-2 border border-white/10 p-6 flex items-start gap-4 hover:border-primary/50 transition-all"
                  >
                    <div className={`w-2 h-2 rounded-full ${category.color.replace('text-', 'bg-')} mt-2 flex-shrink-0`} />
                    <div className="text-gray-300 leading-relaxed text-sm">{item}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
        className="mt-20 pt-20 border-t border-white/10"
      >
        <div className="bg-dark-2 border border-primary/50 p-8 text-center">
          <div className="text-6xl font-display font-black text-primary mb-4">
            {records.reduce((acc, cat) => acc + cat.items.length, 0)}+
          </div>
          <div className="text-xl text-white font-semibold mb-2 uppercase tracking-wider">
            Official Records
          </div>
          <div className="text-gray-400 max-w-2xl mx-auto">
            Cristiano Ronaldo holds or has held these official records throughout his career, 
            setting the benchmark for future generations.
          </div>
        </div>
      </motion.div>
    </div>
  )
}

