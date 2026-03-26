// import React from 'react'
// import image1 from "../assets/image1.webp"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";

function Card({name,image,id,price,type}) {
  return ( 
    <div className='w-[250px] h-[330px] bg-white p-4 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-green-400 '>
        <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
            <img src={image} alt='' className='object-cover' />
        </div>

        <div className='text-2xl font-semibold'>
          {name}
        </div>


        <div className='w-full flex justify-between items-center'>
          <div className='text-lg font-bold text-green-500'>Rs {price}</div>

          <div className='flex justify-center text-green-500 
          items-center gap-2 text-lg font-semibold' >
            {/* <GiChickenOven /> */}
            {type==="veg"?<LuLeafyGreen />:<GiChickenOven />}<span>{type}</span>
          </div>
        </div>
        <button className='w-full p-3 rounded-lg
         bg-green-500 text-white hover:bg-green-400 transition-all'>Add to dish</button>
      
    </div>
  )
}

export default Card
