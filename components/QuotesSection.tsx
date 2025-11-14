'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Quote } from 'lucide-react'

const quotes = [
  {
    text: 'I\'m living a dream I never want to wake up from.',
    context: 'On his career',
  },
  {
    text: 'Your love makes me strong, your hate makes me unstoppable.',
    context: 'On motivation',
  },
  {
    text: 'I don\'t have to show anything to anyone. There is nothing to prove.',
    context: 'On his legacy',
  },
  {
    text: 'Talent without working hard is nothing.',
    context: 'On work ethic',
  },
  {
    text: 'I see myself as the best footballer in the world. If you don\'t believe you are the best, then you will never achieve all that you are capable of.',
    context: 'On self-belief',
  },
]

export default function QuotesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })
  const [currentQuote, setCurrentQuote] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isInView])

  return (
    <section id="quotes" className="py-32 bg-black border-t border-white/5">
      <div ref={ref} className="container mx-auto px-6 md:px-12 lg:px-16 xl:px-20 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="text-xs text-primary uppercase tracking-[0.3em] font-semibold mb-4">
            In His Words
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-display font-black text-white tracking-tight mb-6">
            QUOTES
          </h2>
        </motion.div>

        <div className="relative min-h-[400px] flex items-center justify-center">
          {quotes.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={
                index === currentQuote
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 40 }
              }
              transition={{ duration: 0.8 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
            >
              <Quote className="w-12 h-12 text-primary mb-8 opacity-20" />
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-light text-white leading-relaxed mb-6 max-w-4xl">
                &ldquo;{quote.text}&rdquo;
              </blockquote>
              <p className="text-sm text-gray-400 uppercase tracking-wider">
                {quote.context}
              </p>
            </motion.div>
          ))}

          {/* Quote Indicators */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
            {quotes.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuote(index)}
                className={`h-1 transition-all ${
                  index === currentQuote
                    ? 'w-8 bg-primary'
                    : 'w-1 bg-white/20'
                }`}
                aria-label={`Quote ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

