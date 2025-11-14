'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import TeamLogo from './TeamLogo'

const seasons = [
  { season: '2002-03', goals: 5, assists: 6, club: 'Sporting CP' },
  { season: '2003-04', goals: 6, assists: 7, club: 'Man Utd' },
  { season: '2004-05', goals: 9, assists: 8, club: 'Man Utd' },
  { season: '2005-06', goals: 12, assists: 9, club: 'Man Utd' },
  { season: '2006-07', goals: 23, assists: 20, club: 'Man Utd' },
  { season: '2007-08', goals: 42, assists: 8, club: 'Man Utd' },
  { season: '2008-09', goals: 26, assists: 12, club: 'Man Utd' },
  { season: '2009-10', goals: 33, assists: 12, club: 'Real Madrid' },
  { season: '2010-11', goals: 53, assists: 18, club: 'Real Madrid' },
  { season: '2011-12', goals: 60, assists: 15, club: 'Real Madrid' },
  { season: '2012-13', goals: 55, assists: 12, club: 'Real Madrid' },
  { season: '2013-14', goals: 51, assists: 14, club: 'Real Madrid' },
  { season: '2014-15', goals: 61, assists: 21, club: 'Real Madrid' },
  { season: '2015-16', goals: 51, assists: 15, club: 'Real Madrid' },
  { season: '2016-17', goals: 42, assists: 12, club: 'Real Madrid' },
  { season: '2017-18', goals: 44, assists: 8, club: 'Real Madrid' },
  { season: '2018-19', goals: 28, assists: 10, club: 'Juventus' },
  { season: '2019-20', goals: 37, assists: 7, club: 'Juventus' },
  { season: '2020-21', goals: 36, assists: 5, club: 'Juventus' },
  { season: '2021-22', goals: 24, assists: 3, club: 'Man Utd' },
  { season: '2022-23', goals: 16, assists: 2, club: 'Man Utd' },
  { season: '2023-24', goals: 54, assists: 14, club: 'Al Nassr' },
]

const maxGoals = Math.max(...seasons.map(s => s.goals))

const getIntensity = (goals: number) => {
  const ratio = goals / maxGoals
  if (ratio >= 0.9) return 'bg-primary'
  if (ratio >= 0.7) return 'bg-primary/80'
  if (ratio >= 0.5) return 'bg-primary/60'
  if (ratio >= 0.3) return 'bg-primary/40'
  return 'bg-primary/20'
}

export default function Heatmap() {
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
          Goals Heatmap by Season
        </h3>
        <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">
          Visual representation of goals scored across all seasons. Darker colors indicate higher goal counts.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
        {seasons.map((season, index) => (
          <motion.div
            key={season.season}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: index * 0.03, duration: 0.4 }}
            whileHover={{ scale: 1.1, zIndex: 10 }}
            className={`aspect-square ${getIntensity(season.goals)} border border-white/20 p-4 flex flex-col justify-between cursor-pointer group relative`}
          >
            <div className="text-xs text-white/80 uppercase tracking-wider">
              {season.season.split('-')[0]}
            </div>
            <div>
              <div className="text-3xl font-display font-black text-white mb-1">
                {season.goals}
              </div>
              <div className="text-xs text-white/60 uppercase tracking-wider">Goals</div>
            </div>
            <div className="flex items-center justify-center gap-2">
              <TeamLogo teamName={season.club} size={24} />
              <span className="text-[10px] text-white/60 uppercase tracking-wider">
                {season.club}
              </span>
            </div>
            {/* Tooltip on hover */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black border border-white/20 p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
              <div className="text-sm font-semibold text-white mb-1">{season.season}</div>
              <div className="text-xs text-gray-400">
                {season.goals} Goals • {season.assists} Assists
              </div>
              <div className="text-xs text-gray-500">{season.club}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8 }}
        className="mt-12 flex items-center gap-6 justify-center flex-wrap"
      >
        <span className="text-xs text-gray-400 uppercase tracking-wider">Intensity:</span>
        {['Low', 'Medium', 'High', 'Very High'].map((label, index) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 ${
                index === 0
                  ? 'bg-primary/20'
                  : index === 1
                  ? 'bg-primary/40'
                  : index === 2
                  ? 'bg-primary/60'
                  : 'bg-primary'
              } border border-white/20`}
            />
            <span className="text-xs text-gray-400">{label}</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

