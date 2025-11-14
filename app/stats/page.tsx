'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ScrollProgress'
import BackToTop from '@/components/BackToTop'
import StatsOverview from '@/components/stats/StatsOverview'
import ClubStats from '@/components/stats/ClubStats'
import NationalTeamStats from '@/components/stats/NationalTeamStats'
import SeasonStats from '@/components/stats/SeasonStats'
import Records from '@/components/stats/Records'
import DetailedCharts from '@/components/stats/DetailedCharts'
import AchievementsBreakdown from '@/components/stats/AchievementsBreakdown'
import GoalBreakdown from '@/components/stats/GoalBreakdown'
import PerformanceMetrics from '@/components/stats/PerformanceMetrics'
import Heatmap from '@/components/stats/Heatmap'
import Milestones from '@/components/stats/Milestones'
import ComparisonTool from '@/components/stats/ComparisonTool'
import AdvancedCharts from '@/components/stats/AdvancedCharts'

export default function StatsPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'clubs', label: 'Clubs' },
    { id: 'national', label: 'National Team' },
    { id: 'seasons', label: 'Seasons' },
    { id: 'goalbreakdown', label: 'Goal Breakdown' },
    { id: 'metrics', label: 'Performance' },
    { id: 'heatmap', label: 'Heatmap' },
    { id: 'milestones', label: 'Milestones' },
    { id: 'comparison', label: 'Comparison' },
    { id: 'advancedcharts', label: 'Advanced Charts' },
    { id: 'records', label: 'Records' },
    { id: 'charts', label: 'Charts' },
    { id: 'achievements', label: 'Achievements' },
  ]

  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main className="min-h-screen bg-black pt-24">
        {/* Page Header */}
        <section className="py-20 border-b border-white/10">
          <div className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
            <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
              Detailed Statistics
            </div>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-display font-black text-white tracking-tight mb-6">
              STATISTICS
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
              Comprehensive data and analytics from Cristiano Ronaldo's legendary career. 
              Every goal, assist, and achievement meticulously documented.
            </p>
          </div>
        </section>

        {/* Tabs */}
        <div className="sticky top-24 z-40 bg-black/95 backdrop-blur-xl border-b border-white/10">
          <div className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
            <div className="flex overflow-x-auto gap-1 py-4 scrollbar-hide">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'text-white border-b-2 border-primary bg-primary/5'
                      : 'text-gray-500 hover:text-white border-b-2 border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="py-20">
          {activeTab === 'overview' && <StatsOverview />}
          {activeTab === 'clubs' && <ClubStats />}
          {activeTab === 'national' && <NationalTeamStats />}
          {activeTab === 'seasons' && <SeasonStats />}
          {activeTab === 'goalbreakdown' && <GoalBreakdown />}
          {activeTab === 'metrics' && <PerformanceMetrics />}
          {activeTab === 'heatmap' && <Heatmap />}
          {activeTab === 'milestones' && <Milestones />}
          {activeTab === 'comparison' && <ComparisonTool />}
          {activeTab === 'advancedcharts' && <AdvancedCharts />}
          {activeTab === 'records' && <Records />}
          {activeTab === 'charts' && <DetailedCharts />}
          {activeTab === 'achievements' && <AchievementsBreakdown />}
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

