import React, { useContext } from 'react'
import { ApiData } from './ContextApi'
import { Link } from 'react-router-dom'

const Banner = () => {
    let data=useContext(ApiData)
  return (
    <>
        <div className='max-w-[1320px] mx-auto'>
            <div className='flex flex-wrap'>
                {data.map((item)=>(
                    <div className='w-[32%]  mr-[12px] shadow-xl

'>
                      
                         <img className='ml-[60px]' src={item.thumbnail} alt="" />
                        <Link to="/about" className='font-[600] text-[24px] text-center ml-[50px] pt-[10px] pb-[10px]'>{item.title}</Link>
                        <h4 className='text-[18px] text-center pb-[10px]'>{item.description}</h4>
                        <h5 className='text-[18px] text-center pb-[10px]'>{item.category}</h5>
                        <h6 className='text-[20px]  text-center pb-[10px] text-red-500'>TK.{item.price}</h6>
                        
                    </div>

                ))
                
                }

            </div>

        </div>
    </>
  )
}

export default Banner