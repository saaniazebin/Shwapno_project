import React from 'react'
import { Link } from 'react-router-dom'
import { GiHamburgerMenu } from "react-icons/gi";

const Menu_lower = () => {
  return (
    <div className='max-w-[1320px] mx-auto'>
       <div className='flex justify-between items-center gap-[60px] mx-auto text-center m-[10px]'>
               
               <div >
                <a className='flex text-center gap-[8px] text-[20px] font-[600]' href="#"><GiHamburgerMenu className='text-2xl mt-[5px]'/> Shop by catagories</a>
                </div> 
                    <div className='flex gap-[50px] text-center mx-auto text-[20px] font-[400]'>
                         <Link to="/" href="#">Home</Link>
                 <Link to="/about" href="#">Great Details</Link>
                  <a href="#">save</a>
                   <a href="#">Shop</a>
              
                    </div>
                    <div className='flex gap-[30px] text-[18px] text-black-700'>
                        <a href="#">Outlets</a>
                        <a href="#">Hotline</a>
                    </div>
                
                
            
        
       </div>

    </div>
  )
}

export default Menu_lower