'use client'

import { motion } from 'framer-motion'
import { Instagram, Facebook, Twitter, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="py-20 bg-black border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-7xl">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <div className="text-4xl font-display font-black text-white mb-6">CR7</div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              The greatest footballer of all time. A legacy that will inspire generations.
            </p>
          </div>

          <div>
            <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-6">
              Navigation
            </div>
            <ul className="space-y-3">
              {['Home', 'Career', 'Achievements', 'Stats', 'Gallery', 'Quotes'].map((link) => (
                <li key={link}>
                  <a
                    href={link === 'Stats' ? '/stats' : `/#${link.toLowerCase()}`}
                    className="text-sm text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
                  >
                    {link === 'Stats' ? 'Detailed Stats' : link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-6">
              Social
            </div>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: 'https://www.instagram.com/cristiano/', label: 'Instagram' },
                { icon: Facebook, href: 'https://www.facebook.com/Cristiano', label: 'Facebook' },
                { icon: Twitter, href: 'https://twitter.com/Cristiano', label: 'Twitter' },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-white/10 hover:border-primary hover:text-primary transition-all flex items-center justify-center text-white/60"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider">
            &copy; 2024 Cristiano Ronaldo Tribute. Fan-made website.
          </p>
          <button
            onClick={scrollToTop}
            className="w-10 h-10 border border-white/10 hover:border-white hover:bg-white/5 transition-all flex items-center justify-center text-white/60 hover:text-white"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
