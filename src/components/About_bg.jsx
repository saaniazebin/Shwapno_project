import { useContext } from 'react'
import { ApiData } from './ContextApi'

const About_bg = () => {
  let data=useContext(ApiData)
  return (
    <div>
        <div className='max-w-[1320px] mx-auto'>
            <div>
                <h1 className='mt-[40px] text-[34px] text-center'>Here The Products</h1>
            </div>
            <div className='flex flex-wrap'>
                {data.map((item)=>(
                    
                    <div className='w-[32%] mt-[16px] shadow-xl mr-[10px]

'>
                       
                         <img className='text-center' src={item.thumbnail} alt="" />
                        <h3 className='text-[28px] font-[600] text-center '>{item.title}</h3>
                        <h4 className='text-[18px] font-[400] text-center'>Rating {item.rating}</h4>
                        <h5 className='text-[20px] text-center'>Stock: {item.stock}</h5>
                        <h6 className='text-[20px] text-center'>Price :  {item.price}TK</h6>
                        <h1 className='text-[20px] text-center' >{item.discountPercentage}</h1>
                    </div>

                ))
                
                }

            </div>

        </div>
    </div>
  )
}

export default About_bg