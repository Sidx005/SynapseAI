'use client'
import React from 'react'

import HeroWave from './HeroWave'
import GraphSVG from './GraphSVG'
type Props = {}

    // gsap.registerPlugin()


const Hero = (props: Props) => {

  
  return (
    <section className='relative   overflow-hidden h-fit w-full'  >
<div className="absolute inset-0 -z-10">
  <HeroWave />
</div>

        <div style={{boxShadow:"inset 0 -90px 20px rgba(0,0,0,0.9)"}} className="w-full h-full leading-relaxed font-shoulders relative py-20 flex flex-col items-center bg-transparent justify-center z-40 text-center">
        <div className='tracking-[5px] text-4xl bg-gradient-to-b from-[#fff] bg-clip-text text-transparent to-[#45A998] md:text-[100px] font-shoulders'> 
            <p className='font-shoulders'>INVEST BIG</p>
            <p className='font-shoulders'>WIN BIG</p>
        </div>
        <button className="flex border-white md:scale-75 scale-[0.7] min-w-52 mt-5 px-5 py-3 items-center justify-center  border rounded-full">
        <div className="flex border-white min-w-52 py-3 px-5 items-center justify-center  border rounded-full">
<div  className=" text-3xl bg-gradient-to-br text-white font-bold from-cyan-500 rounded-full h-full w-full px-3 py-3 to-[#00FF7F] leading-relaxed  ">Get Started</div>
        </div>
        </button>
        <div  className="flex scale-150 after:w-full after:h-12 after:absolute after:left-0 after:bg-black after:-bottom-5 after:blur-[7.5px]  h-32 w-1/2 justify-center items-center mt-10 ">
        <GraphSVG/>
        </div>
        </div>
    </section>
  )
}

export default Hero