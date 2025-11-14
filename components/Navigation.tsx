'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/#career', label: 'Career' },
  { href: '/#achievements', label: 'Achievements' },
  { href: '/stats', label: 'Detailed Stats' },
  { href: '/#gallery', label: 'Gallery' },
  { href: '/#quotes', label: 'Quotes' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    if (href.startsWith('/')) {
      if (href === '/stats') {
        window.location.href = '/stats'
      } else if (href.includes('#')) {
        e.preventDefault()
        const [path, hash] = href.split('#')
        if (path === '/') {
          window.location.href = href
        }
      }
      return
    }
    
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      const offset = (element as HTMLElement).offsetTop - 80
      window.scrollTo({ top: offset, behavior: 'smooth' })
      setMobileOpen(false)
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="flex items-center justify-between h-24">
          <div className="text-3xl font-display font-black text-white tracking-tight">
            CR7
          </div>

          <ul className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(item.href, e)}
                  className="text-sm text-white/80 hover:text-white transition-colors font-medium uppercase tracking-wider relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden py-6 space-y-4"
            >
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(item.href, e)}
                    className="block text-white/80 hover:text-white transition-colors font-medium uppercase tracking-wider text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
