import React from 'react'
import one from "../assets/shwapno_logo.png"
import { FaCarSide } from "react-icons/fa";

const Menu = () => {
  return (
    <div className=' bg-red-500'>
          <div className='max-w-[1320px] mx-auto '>
            <div className=' flex item-center gap-10'>
                 <div>
            <img className='m-2 text-4xl' src={one} alt="" />
             </div>
       <div>
         <div className='m-[10px]'>
        <button className='flex gap-[13] pt-[10px] pr-[40px] pb-[10px] pl-[40px] border-[2px] border-solid border-white-200 bg-red text-white '><FaCarSide className='text-2xl mr-[15px]'/> Select your location</button>
       </div>
             
        </div> 


            </div>
           </div>
        
        
    </div>
  )
}

export default Menu