"use client"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { useRef, useState, useEffect } from "react"

gsap.registerPlugin(ScrollTrigger)

type Props = {}

const Features = (props: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)
  const [isDesktop, setIsDesktop] = useState(false)
  const [activeImage, setActiveImage] = useState(1) // 👈 track which image to show

  useEffect(() => {
    setIsDesktop(window.innerWidth >= 768)
    const onResize = () => setIsDesktop(window.innerWidth >= 768)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  useGSAP(() => {
    if (!textRef.current) return
    const text = textRef.current.innerText
    textRef.current.innerHTML = text
      .split("")
      .map((char) => (char === " " ? `<span>&nbsp;</span>` : `<span>${char}</span>`))
      .join("")
    const chars = textRef.current.querySelectorAll("span")

    if (isDesktop) {
      gsap.fromTo(
        chars,
        { yPercent: 80, opacity: 0, rotateY: 90 },
        { yPercent: 0, opacity: 1, rotateY: 0, duration: 1, stagger: 0.05 },
      )
    } else {
      gsap.fromTo(chars, { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.05 })
    }
  }, [isDesktop])

  useEffect(() => {
    gsap.fromTo(
      `.feature-img-${activeImage}`,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    )
  }, [activeImage])

  return (
    <div
      ref={ref}
      style={{ backgroundImage: "linear-gradient(-36deg, #000 20%,#000 50%, #000 94%)" }}
      className="h-fit p-25 flex flex-col"
    >
      <h1
        ref={textRef}
        className="text-5xl w-full text-neutral-500 uppercase font-shoulders 
                   md:bg-gradient-to-br md:from-neutral-300 md:bg-clip-text 
                   md:text-transparent md:to-neutral-500"
      >
        What Do We Offer ?
      </h1>

      <div className="w-full flex md:flex-row flex-col-reverse justify-between items-center">
        {/* Features list */}
        <div className="flex md:flex-col flex-row w-full overflow-auto gap-5">
          <div
            id="f1"
            onMouseEnter={() => setActiveImage(1)}
            className="text-left mt-10 shrink-0 text-white font-shoulders cursor-pointer"
          >
            <h1 className="text-3xl font-medium">AI-Powered Insights</h1>
            <p className="max-w-lg mt-2 text-lg">
              Leverage advanced AI algorithms to analyze market trends and provide actionable insights.
            </p>
          </div>
          <div
            id="f2"
            onMouseEnter={() => setActiveImage(2)}
            className="text-left shrink-0 text-white font-shoulders cursor-pointer"
          >
            <h1 className="text-3xl font-medium">Smart Automation</h1>
            <p className="max-w-lg mt-2 text-lg">
              Automate repetitive workflows with AI to save time and boost productivity.
            </p>
          </div>
          <div
            id="f3"
            onMouseEnter={() => setActiveImage(3)}
            className="text-left text-white shrink-0  font-shoulders cursor-pointer"
          >
            <h1 className="text-3xl font-medium">Predictive Analytics</h1>
            <p className="max-w-lg mt-2 text-wrap text-lg">
              Use predictive modeling to forecast outcomes and make data-driven business decisions.
            </p>
          </div>
        </div>

        {/* Image container with 3 stacked images */}
        <div className="flex justify-center items-center w-full md:w-1/2">
          <div className="relative w-80 h-80 md:w-[500px] md:h-[500px]">
            {/* Image 1 */}
            <Image
              alt="feature-1"
              src="/Robot.png"
              fill
              className={`object-contain scale-150  
                         feature-img-1 ${activeImage === 1 ? "block" : "hidden"}`}
            />
            {/* Image 2 */}
            <Image
              alt="feature-2"
              src="/Wallet.png"
              fill
              className={`object-contain scale-150  
                         feature-img-2 ${activeImage === 2 ? "block" : "hidden"}`}
            />
            {/* Image 3 */}
            <Image
              alt="feature-3"
              src="/Analytics1.png"
              fill
              className={`object-contain scale-150  
                         feature-img-3 ${activeImage === 3 ? "block" : "hidden"}`}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Features
