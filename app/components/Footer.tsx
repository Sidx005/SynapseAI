import Image from 'next/image'
import React from 'react'
import { FaDiscord, FaGofore } from 'react-icons/fa'
import { FaLinkedin, FaXTwitter } from 'react-icons/fa6'

type Props = {}

const Footer = (props: Props) => {
  return (
    <div style={{backgroundImage:'linear-gradient(-230deg,#0000 11%,#0000 58%'}} className='w-full overflow-hidden p-10 py-20 h-full gap-10 flex flex-col items-center justify-center'>
        <Image alt='logo' src={'/Logo.png'} className='scale-150' height={70} width={70}/>
        <h1 style={{WebkitTextStroke:'8px transparent'}} className=' md:text-[15em] bg-gradient-to-b text-7xl from-[#C8C7C7] to-[#547d7d] bg-clip-text text-neutral-700  uppercase '>Synapse</h1>
      <div className="px-5 py-3 bg-gradient-to-b from-white to-neutral-700 flex items-center justify-center gap-5 rounded-full mt-5 text-xl font-medium text-black">
        Get started  <Image height={30} width={30} alt='' src={'/Visit.png'}/>
      </div>
      <div className="flex mt-5 items-center  justify-center gap-5">
        <div className="w-10 flex items-center justify-center  text-xl bg-white text-black rounded-full  h-10">

            <FaLinkedin/>
        </div>     
          <div className="w-10 flex items-center justify-center  text-xl bg-white text-black rounded-full  h-10">
            <FaDiscord/>
        </div>  
        <div className="w-10 flex items-center justify-center  text-xl bg-white text-black rounded-full  h-10">
            <FaXTwitter/>
        </div>
      </div>
      <p className="text-white">© 2025 —  Synapse.  All rights reserved</p>
    </div>
  )
}

export default Footer