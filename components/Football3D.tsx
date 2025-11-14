'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Football3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!canvasRef.current || !isInView) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    let rotation = 0
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(canvas.width, canvas.height) * 0.15

    const drawFootball = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      ctx.save()
      ctx.translate(centerX, centerY)
      ctx.rotate(rotation)

      // Draw football
      ctx.beginPath()
      ctx.arc(0, 0, radius, 0, Math.PI * 2)
      ctx.fillStyle = '#FFFFFF'
      ctx.fill()
      ctx.strokeStyle = '#000000'
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw pentagon pattern
      const sides = 5
      const angle = (Math.PI * 2) / sides
      
      for (let i = 0; i < sides; i++) {
        const x = radius * 0.7 * Math.cos(angle * i)
        const y = radius * 0.7 * Math.sin(angle * i)
        
        ctx.beginPath()
        ctx.moveTo(x, y)
        for (let j = 1; j <= sides; j++) {
          const px = x + radius * 0.15 * Math.cos(angle * j + angle * i)
          const py = y + radius * 0.15 * Math.sin(angle * j + angle * i)
          ctx.lineTo(px, py)
        }
        ctx.closePath()
        ctx.fillStyle = '#000000'
        ctx.fill()
      }

      ctx.restore()

      rotation += 0.02
      requestAnimationFrame(drawFootball)
    }

    drawFootball()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [isInView])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 1 }}
      className="w-full h-full"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ background: 'transparent' }}
      />
    </motion.div>
  )
}

