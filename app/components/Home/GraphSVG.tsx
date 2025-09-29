import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

type Props = {}

const GraphSVG = (props: Props) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const dotsRef = useRef<(SVGCircleElement | null)[]>([])

  useGSAP(() => {
    if (!svgRef.current) return

    const paths = svgRef.current.querySelectorAll("#graphSVG")
    const dots = dotsRef.current.filter(Boolean)

    paths.forEach((path) => {
      const length = (path as SVGPathElement).getTotalLength()
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: -length
      })
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 3,
        ease: "power2.inOut",
        delay: 0.5
      })
    })

    if (dots.length > 0) {
      gsap.set(dots, { scale: 0, opacity: 0 })
      gsap.to(dots, {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        stagger: 0.3,
        delay: 2,
        ease: "back.out(1.7)"
      })

      gsap.to(dots, {
        scale: 1.2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        delay: 3,
        ease: "power2.inOut"
      })
    }

    const glowPath = svgRef.current.querySelector("#glowPath")
    if (glowPath) {
      gsap.to(glowPath, {
        opacity: 0.6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      })
    }
  }, [])

  return (
    <svg 
      ref={svgRef}
      className='h-full w-full' 
      xmlns="http://www.w3.org/2000/svg" 
      width="476" 
      height="222" 
      viewBox="0 0 476 222"  
      fill="none"
    >
      <defs>
        <linearGradient id="paint0_linear_graph" x1="0" y1="0" x2="476" y2="222" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00FF7F"/>
          <stop offset="0.5" stopColor="#47FFB5"/>
          <stop offset="1" stopColor="#00FFFF"/>
        </linearGradient>
        
        <linearGradient id="paint1_glow" x1="0" y1="0" x2="476" y2="222" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00FF7F" stopOpacity="0.3"/>
          <stop offset="0.5" stopColor="#47FFB5" stopOpacity="0.5"/>
          <stop offset="1" stopColor="#00FFFF" stopOpacity="0.3"/>
        </linearGradient>

        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Glow effect path */}
      <path 
        id='glowPath'
        d="M471.81 4.34181L312.31 138.842L312.31 87.8418L152.81 205.842L106.5 161.608L0 239.608M471.81 4.34181L409.31 17.3418M471.81 4.34181L471.81 51.8418" 
        stroke='url(#paint1_glow)' 
        fill="none" 
        strokeWidth="12"
        opacity="0.4"
        filter="url(#glow)"
      />

      {/* Main path */}
      <path 
        id='graphSVG' 
        d="M471.81 4.34181L312.31 138.842L312.31 87.8418L152.81 205.842L106.5 161.608L0 239.608M471.81 4.34181L409.31 17.3418M471.81 4.34181L471.81 51.8418" 
        stroke='url(#paint0_linear_graph)' 
        fill="none" 
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Data points */}
      <circle 
        ref={el => { dotsRef.current[0] = el; }}
        cx="471.81" 
        cy="4.34181" 
        r="6" 
        fill="#00FF7F"
        filter="url(#glow)"
      />
      <circle 
        ref={el => { dotsRef.current[1] = el; }}
        cx="312.31" 
        cy="138.842" 
        r="5" 
        fill="#47FFB5"
        filter="url(#glow)"
      />
      <circle 
        ref={el => { dotsRef.current[2] = el; }}
        cx="152.81" 
        cy="205.842" 
        r="5" 
        fill="#00FFFF"
        filter="url(#glow)"
      />
      <circle 
        ref={el => { dotsRef.current[3] = el; }}
        cx="106.5" 
        cy="161.608" 
        r="4" 
        fill="#00FF7F"
        filter="url(#glow)"
      />
      <circle 
        ref={el => { dotsRef.current[4] = el; }}
        cx="0" 
        cy="239.608" 
        r="4" 
        fill="#47FFB5"
        filter="url(#glow)"
      />

      {/* Grid lines for better visual appeal */}
      <g opacity="0.1" stroke="#00FF7F" strokeWidth="1">
        <line x1="0" y1="50" x2="476" y2="50"/>
        <line x1="0" y1="100" x2="476" y2="100"/>
        <line x1="0" y1="150" x2="476" y2="150"/>
        <line x1="0" y1="200" x2="476" y2="200"/>
        <line x1="100" y1="0" x2="100" y2="222"/>
        <line x1="200" y1="0" x2="200" y2="222"/>
        <line x1="300" y1="0" x2="300" y2="222"/>
        <line x1="400" y1="0" x2="400" y2="222"/>
      </g>
    </svg>
  )
}

export default GraphSVG