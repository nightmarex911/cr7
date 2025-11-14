'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  PieChart,
  Pie,
  Cell,
} from 'recharts'

const goalsByMonth = [
  { month: 'Aug', goals: 45 },
  { month: 'Sep', goals: 52 },
  { month: 'Oct', goals: 58 },
  { month: 'Nov', goals: 61 },
  { month: 'Dec', goals: 67 },
  { month: 'Jan', goals: 54 },
  { month: 'Feb', goals: 49 },
  { month: 'Mar', goals: 62 },
  { month: 'Apr', goals: 71 },
  { month: 'May', goals: 78 },
  { month: 'Jun', goals: 65 },
  { month: 'Jul', goals: 42 },
]

const goalsByAge = [
  { age: 18, goals: 6, assists: 7 },
  { age: 20, goals: 23, assists: 20 },
  { age: 25, goals: 60, assists: 14 },
  { age: 30, goals: 54, assists: 18 },
  { age: 35, goals: 37, assists: 5 },
  { age: 40, goals: 54, assists: 14 },
]

const goalsByType = [
  { name: 'Right Foot', value: 542, color: '#DC2626' },
  { name: 'Left Foot', value: 186, color: '#F4D03F' },
  { name: 'Header', value: 143, color: '#10B981' },
  { name: 'Free Kick', value: 58, color: '#3B82F6' },
  { name: 'Penalty', value: 146, color: '#8B5CF6' },
]

const goalsByMinute = [
  { minute: '0-15', goals: 89 },
  { minute: '16-30', goals: 112 },
  { minute: '31-45', goals: 134 },
  { minute: '46-60', goals: 145 },
  { minute: '61-75', goals: 187 },
  { minute: '76-90', goals: 226 },
]

const performanceAttributes = [
  { subject: 'Speed', A: 95, fullMark: 100 },
  { subject: 'Finishing', A: 98, fullMark: 100 },
  { subject: 'Free Kicks', A: 92, fullMark: 100 },
  { subject: 'Headers', A: 88, fullMark: 100 },
  { subject: 'Dribbling', A: 91, fullMark: 100 },
  { subject: 'Passing', A: 85, fullMark: 100 },
  { subject: 'Leadership', A: 97, fullMark: 100 },
  { subject: 'Consistency', A: 99, fullMark: 100 },
]

export default function AdvancedCharts() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl space-y-20">
      {/* Goals by Month */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Goals Distribution by Month
        </h3>
        <div className="bg-dark-2 border border-white/10 p-8 h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={goalsByMonth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#FFFFFF20" />
              <XAxis dataKey="month" stroke="#FFFFFF60" />
              <YAxis stroke="#FFFFFF60" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1A1A1A',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="goals"
                stroke="#DC2626"
                strokeWidth={3}
                dot={{ fill: '#DC2626', r: 6 }}
                name="Goals"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Goals by Age */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
          Performance by Age
        </h3>
        <div className="bg-dark-2 border border-white/10 p-8 h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={goalsByAge}>
              <CartesianGrid strokeDasharray="3 3" stroke="#FFFFFF20" />
              <XAxis dataKey="age" stroke="#FFFFFF60" />
              <YAxis stroke="#FFFFFF60" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1A1A1A',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                }}
              />
              <Legend />
              <Bar dataKey="goals" fill="#DC2626" name="Goals" />
              <Bar dataKey="assists" fill="#3B82F6" name="Assists" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Goals by Type */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
        className="grid md:grid-cols-2 gap-8"
      >
        <div>
          <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
            Goals by Type
          </h3>
          <div className="bg-dark-2 border border-white/10 p-8 h-96">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={goalsByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {goalsByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A1A',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#FFFFFF',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Goals by Minute */}
        <div>
          <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight">
            Goals by Minute
          </h3>
          <div className="bg-dark-2 border border-white/10 p-8 h-96">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={goalsByMinute}>
                <CartesianGrid strokeDasharray="3 3" stroke="#FFFFFF20" />
                <XAxis dataKey="minute" stroke="#FFFFFF60" />
                <YAxis stroke="#FFFFFF60" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A1A1A',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#FFFFFF',
                  }}
                />
                <Bar dataKey="goals" fill="#F4D03F" name="Goals" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* Performance Radar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.6 }}
      >
        <h3 className="text-3xl font-display font-black text-white mb-8 tracking-tight text-center">
          Performance Attributes
        </h3>
        <div className="bg-dark-2 border border-white/10 p-8 h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={performanceAttributes}>
              <PolarGrid stroke="#FFFFFF20" />
              <PolarAngleAxis dataKey="subject" stroke="#FFFFFF60" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#FFFFFF60" />
              <Radar
                name="CR7"
                dataKey="A"
                stroke="#DC2626"
                fill="#DC2626"
                fillOpacity={0.6}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1A1A1A',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  )
}

