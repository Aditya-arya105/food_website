import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { IoBagCheckOutline } from "react-icons/io5";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
// import Nav from '../components/nav'

function Nav() {
    let{input,setInput,Cate,setCate,showCart,setShowCart}=useContext(dataContext)
    useEffect(()=>{
            let newlist=food_items.filter((item)=>item.food_name.
            includes(input)||item.food_name.toLowerCase().includes(input))
            setCate(newlist)
    },[input])
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8'>
        <div className='w-[60px] h-[60px] bg-white flex 
        justify-center items-center rounded-md shadow-md'>
            <MdFastfood className='w-[30px] h-[30px] text-green-500' />
        </div>

        <form className='w-[45%] h-[60px] bg-white flex items-center px-5 gap-5
         rounded-md shadow-md md:w-[70%]'onSubmit={(e)=>e.preventDefault()}>
            <IoSearch  className='w-[30px] h-[30px] text-green-500'/>
            <input type='text'placeholder='Search Items....'
            className='w-[100%] outline-none text-[16px] md:text-[20px]'
            onChange={(e)=>setInput(e.target.value)} value={input}></input>

        </form>

        <div className='w-[60px] h-[60px] bg-white flex 
        justify-center items-center rounded-md shadow-md relative cursor-pointer' onClick={()=>{
            setShowCart(true)
        }}>
            <span className='absolute top-0 right-2 text-green-500 font-bold text-[18px]'>0</span>
            <IoBagCheckOutline className='w-[30px] h-[30px] text-green-500'   />

        </div>
      
    </div>
  )
}

export default Nav

