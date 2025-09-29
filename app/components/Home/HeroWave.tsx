'use client'
import React, { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

type Props = {}

const HeroWave = (props: Props) => {
  const waveRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useGSAP(() => {
    if (!waveRef.current || !svgRef.current) return

    // Continuous rotation animation
    gsap.to(waveRef.current, {
      rotation: 360,
      duration: 60,
      ease: "none",
      repeat: -1
    })

    // Subtle scale pulsing
    gsap.to(svgRef.current, {
      scale: 1.05,
      duration: 8,
      yoyo: true,
      repeat: -1,
      ease: "power2.inOut"
    })

    // Path animation
    const path = svgRef.current.querySelector('path')
    if (path) {
      gsap.to(path, {
        strokeDashoffset: -1000,
        duration: 20,
        ease: "none",
        repeat: -1
      })
    }
  }, [])

  return (
    <div className="w-full h-full relative overflow-hidden">
      <div 
        ref={waveRef}
        className="absolute inset-0 w-full h-full flex items-center justify-center"
        style={{ transformOrigin: 'center center' }}
      >
        <svg 
          ref={svgRef}
          xmlns="http://www.w3.org/2000/svg" 
          className="w-full h-full min-w-[150%] min-h-[150%] object-cover" 
          viewBox="0 0 1417 846" 
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient
              id="paint0_linear_26_68"
              x1="78.6995"
              y1="63.4596"
              x2="1542.35"
              y2="848.737"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#00FF7F" stopOpacity="0.8" />
              <stop offset="0.3" stopColor="#47FFB5" stopOpacity="0.6" />
              <stop offset="0.7" stopColor="#00FFFF" stopOpacity="0.4" />
              <stop offset="1" stopColor="#00FF7F" stopOpacity="0.2" />
            </linearGradient>
            
            <filter
              id="filter0_f_26_68"
              x="-200"
              y="-100"
              width="2000"
              height="1046"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur stdDeviation="30" result="effect1_foregroundBlur_26_68" />
            </filter>

            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          <g filter="url(#filter0_f_26_68)">
            <path
              d="M82.4673 56.4371C5.7222 451.717 483.272 358.882 483.272 358.882C704.193 344.545 798.683 173.379 1094.96 416.906C1391.24 660.434 1306.84 766.692 1583.71 771.642"
              stroke="url(#paint0_linear_26_68)"
              strokeWidth="60"
              strokeDasharray="200 100"
              strokeLinecap="round"
              fill="none"
              filter="url(#glow)"
            />
          </g>

          {/* Additional decorative elements */}
          <circle cx="200" cy="200" r="3" fill="#00FF7F" opacity="0.6" />
          <circle cx="800" cy="400" r="2" fill="#47FFB5" opacity="0.4" />
          <circle cx="1200" cy="300" r="4" fill="#00FFFF" opacity="0.5" />
          <circle cx="400" cy="600" r="2.5" fill="#00FF7F" opacity="0.3" />
        </svg>
      </div>

      {/* Additional overlay gradients for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/20 to-black/60"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
    </div>
  )
}

export default HeroWave
