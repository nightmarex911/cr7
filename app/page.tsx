'use client'

import Hero from '@/components/Hero'
import Navigation from '@/components/Navigation'
import CareerTimeline from '@/components/CareerTimeline'
import Achievements from '@/components/Achievements'
import Statistics from '@/components/Statistics'
import InteractiveTimeline from '@/components/InteractiveTimeline'
import StatsChart from '@/components/StatsChart'
import LegendSection from '@/components/LegendSection'
import VideoSection from '@/components/VideoSection'
import QuotesSection from '@/components/QuotesSection'
import ComparisonSection from '@/components/ComparisonSection'
import Footer from '@/components/Footer'
import LoadingScreen from '@/components/LoadingScreen'
import ScrollProgress from '@/components/ScrollProgress'
import BackToTop from '@/components/BackToTop'
import CursorEffect from '@/components/CursorEffect'

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <CursorEffect />
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <CareerTimeline />
        <Achievements />
        <Statistics />
        <InteractiveTimeline />
        <StatsChart />
        <ComparisonSection />
        <LegendSection />
        <VideoSection />
        <QuotesSection />
        
        {/* Link to Detailed Stats */}
        <section className="py-32 bg-black border-t border-white/5">
          <div className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl text-center">
            <h2 className="text-5xl md:text-6xl font-display font-black text-white mb-6 tracking-tight">
              Want More Details?
            </h2>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Explore comprehensive statistics, records, and detailed data from every aspect of his career.
            </p>
            <a
              href="/stats"
              className="inline-block px-12 py-4 bg-white text-black hover:bg-primary hover:text-white transition-all duration-300 font-semibold text-sm uppercase tracking-wider"
            >
              View Detailed Statistics
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
