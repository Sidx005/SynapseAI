'use client'
import React, { useState, useRef, useEffect } from 'react'
import DemoSVG from './DemoSVG'

type Props = {}

const Demo = (props: Props) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const boxRef = useRef<HTMLDivElement>(null)

  // All images
  const images = ["/Dash1.jpg", "/Dash2.jpg", "/Dash3.jpg","/Dash4.jpg"]
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, 1000) // Change image every 3 seconds

    return () => clearInterval(interval)
  }, [images.length])

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!boxRef.current) return
    const rect = boxRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const offsetX = (e.clientX - cx) * 0.1
    const offsetY = (e.clientY - cy) * 0.1

    setMousePosition({ x: offsetX, y: offsetY })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
  }

  return (
    <section className="font-shoulders overflow-hidden py-20 gap-10 text-white flex justify-center px-5 items-center h-fit relative flex-col">
      <h1 className="text-3xl tracking-[10px]">Demo</h1>

      <div
        ref={boxRef}
        onMouseMove={handleMouse}
        onMouseLeave={handleMouseLeave}
        style={{
          boxShadow: `${mousePosition.x}px ${mousePosition.y}px 70px #1EF1D9,
                      ${mousePosition.x}px ${mousePosition.y}px 15px #1EF1D9`,
        }}
        className="sm:w-[500px] w-[350px] p-5 md:w-[900px] h-[350px] rounded-xl bg-black overflow-hidden z-40"
      >
        <img
          src={images[currentIndex]}
          alt="demo"
          className="h-full w-full object-cover rounded-lg transition-opacity duration-700 ease-in-out"
        />
      </div>

      <DemoSVG />
    </section>
  )
}

export default Demo
