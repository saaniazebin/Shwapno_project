import React, { useContext } from 'react'
import { ApiData } from './ContextApi'

const Home_about = () => {
    let data=useContext(ApiData)
  return (
    <>
        <div className='max-w-[1320px] mx-auto'>
            <div className='flex flex-wrap'>
                {data.map((item)=>(
                    <div className='w-[32%] text-center'>
                        <h2 className='text-[20px] text-center pb-[10px] text-red-500'>{item.id}</h2>
                         <img src={item.thumbnail} alt="" />
                        <h8 className='text-[34px] text-center pt-[10px] pb-[10px]'>{item.title}</h8>
                        <h4 className='text-[px] text-center pb-[10px]'>{item.description}</h4>
                        <h5 className='text-center'>{item.category}</h5>
                        <h6>{item.price}</h6>
                        <h7>{item.discountPercentage}</h7>
                    </div>

                ))
                
                }

            </div>

        </div>
    </>
  )
}

export default Home_about