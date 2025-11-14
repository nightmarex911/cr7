'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'

interface TeamLogoProps {
  teamName: string
  size?: number
  className?: string
}

// Local files - ONLY use these if files exist in public/logos/
// For local files: Download logos from icons8.com and place them in public/logos/
// CURRENTLY DISABLED - using CDN only until files are added
const USE_LOCAL_FILES = false // Set to true after adding logo files
const LOCAL_LOGOS: Record<string, string> = {
  'Sporting CP': '/logos/sporting-cp.png',
  'Man Utd': '/logos/manchester-united.png',
  'Manchester United': '/logos/manchester-united.png',
  'Real Madrid': '/logos/real-madrid.png',
  'Juventus': '/logos/juventus.png',
  'Al Nassr': '/logos/al-nassr.png',
  'Portugal': '/logos/portugal.png',
}

// Icons8 CDN links as fallback - trying multiple formats
// Using the same format that works for Real Madrid and Manchester United
const CDN_LOGOS: Record<string, string[]> = {
  'Sporting CP': [
    'https://img.icons8.com/color/256/sporting-cp.png',
    'https://img.icons8.com/fluency/256/sporting-cp.png',
    'https://img.icons8.com/ios-filled/256/sporting-cp.png',
  ],
  'Man Utd': [
    'https://img.icons8.com/color/256/manchester-united-fc.png',
    'https://img.icons8.com/fluency/256/manchester-united-fc.png',
    'https://img.icons8.com/ios-filled/256/manchester-united-fc.png',
  ],
  'Manchester United': [
    'https://img.icons8.com/color/256/manchester-united-fc.png',
    'https://img.icons8.com/fluency/256/manchester-united-fc.png',
    'https://img.icons8.com/ios-filled/256/manchester-united-fc.png',
  ],
  'Real Madrid': [
    'https://img.icons8.com/color/256/real-madrid.png',
    'https://img.icons8.com/fluency/256/real-madrid.png',
    'https://img.icons8.com/ios-filled/256/real-madrid.png',
  ],
  'Juventus': [
    'https://img.icons8.com/color/256/juventus-fc.png',
    'https://img.icons8.com/fluency/256/juventus-fc.png',
    'https://img.icons8.com/ios-filled/256/juventus-fc.png',
    'https://img.icons8.com/ios/256/juventus-fc.png',
    'https://img.icons8.com/material-rounded/256/juventus-fc.png',
    'https://img.icons8.com/windows/256/juventus-fc.png',
    'https://img.icons8.com/fluency-systems-filled/256/juventus-fc.png',
  ],
  'Al Nassr': [
    'https://img.icons8.com/color/256/al-nassr-fc.png',
    'https://img.icons8.com/fluency/256/al-nassr-fc.png',
    'https://img.icons8.com/ios-filled/256/al-nassr-fc.png',
    'https://img.icons8.com/ios/256/al-nassr-fc.png',
    'https://img.icons8.com/material-rounded/256/al-nassr-fc.png',
    'https://img.icons8.com/windows/256/al-nassr-fc.png',
  ],
  'Portugal': [
    'https://img.icons8.com/color/256/portugal-flag.png',
    'https://img.icons8.com/fluency/256/portugal-flag.png',
    'https://img.icons8.com/ios-filled/256/portugal-flag.png',
  ],
}

export default function TeamLogo({ teamName, size = 40, className = '' }: TeamLogoProps) {
  const [imageError, setImageError] = useState(false)
  const [retryCount, setRetryCount] = useState(0)
  
  // Get logo URLs
  const localLogo = USE_LOCAL_FILES ? LOCAL_LOGOS[teamName] : undefined
  const cdnLogos = CDN_LOGOS[teamName] || []
  
  // Try different logo sources - CDN ONLY (since USE_LOCAL_FILES = false)
  const getLogoUrl = () => {
    // Use CDN only (local files disabled until added)
    if (cdnLogos.length > 0) {
      const urlIndex = Math.min(retryCount, cdnLogos.length - 1)
      let logoUrl = cdnLogos[urlIndex]
      
      // Only replace size if it's an Icons8 URL
      if (logoUrl.includes('icons8.com')) {
        // Try different size replacements - match any size pattern
        const sizePatterns = ['/256/', '/480/', '/500/', '/96/', '/128/']
        for (const pattern of sizePatterns) {
          if (logoUrl.includes(pattern)) {
            logoUrl = logoUrl.replace(pattern, `/${size}/`)
            break
          }
        }
      }
      
      return logoUrl
    }
    
    // Fallback to default football icon
    return `https://img.icons8.com/color/${size}/football.png`
  }
  
  const logoPath = getLogoUrl()

  // Reset state when teamName changes
  useEffect(() => {
    setImageError(false)
    setRetryCount(0)
  }, [teamName])

  if (imageError) {
    // Show colored circle with initial letter as fallback
    const initial = teamName.split(' ').map(word => word[0]).join('').substring(0, 2)
    return (
      <div
        className={`inline-flex items-center justify-center rounded-full ${className}`}
        style={{
          width: size,
          height: size,
          backgroundColor: getTeamColor(teamName),
          fontSize: size * 0.4,
          fontWeight: 'bold',
          color: '#FFFFFF',
        }}
        title={teamName}
      >
        {initial}
      </div>
    )
  }

  return (
    <div className={`inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <Image
        key={`${teamName}-${retryCount}`} // Force re-render when URL changes
        src={logoPath}
        alt={`${teamName} logo`}
        width={size}
        height={size}
        className="object-contain"
        unoptimized
        onError={(e) => {
          // Try next CDN URL
          if (retryCount < cdnLogos.length - 1) {
            setTimeout(() => {
              setRetryCount(prev => prev + 1)
            }, 100)
          } 
          // If all CDN URLs failed, show fallback
          else {
            setImageError(true)
          }
        }}
        onLoad={() => {
          // Reset on successful load
          setRetryCount(0)
          setImageError(false)
        }}
      />
    </div>
  )
}

function getTeamColor(teamName: string): string {
  const colors: Record<string, string> = {
    'Sporting CP': '#006600',
    'Man Utd': '#DC0000',
    'Manchester United': '#DC0000',
    'Real Madrid': '#FFD700',
    'Juventus': '#000000',
    'Al Nassr': '#FFFF00',
    'Portugal': '#006600',
  }
  return colors[teamName] || '#666666'
}
