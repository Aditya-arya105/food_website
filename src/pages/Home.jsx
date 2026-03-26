import React, { useContext, useState } from 'react'
import Nav from '../components/nav'
import Category from '../Category'
import Card from '../components/card'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import { ImCross } from "react-icons/im";




function Home() {
  let { Cate, setCate, input, showCart, setShowCart } = useContext(dataContext)

  function filter(category) {
    if (category === "All") {
      setCate(food_items)
    }
    else {
      let newlist = food_items.filter((item) => (item.food_category === category))
      setCate(newlist)
    }

  }
  return (
    <div className='bg-slate-300 w-full min-h-screen'>
      <Nav />
      {!input ? <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
        {Category.map((item) => {
          return <div key={item.id} className='w-[140px] h-[150px] bg-white flex flex-col 
                gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 
                rounded-lg shadow-xl hover:bg-green-300 cursor-pointer 
                transition-all duration-200' onClick={() => filter(item.name)}>
            {item.image}
            {item.name}
          </div>
        }
        )}
      </div> : null}

      <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8'>
        {Cate.map((item) => (
          <Card key={item.id} name={item.food_name} image={item.food_image} price={item.price}
            id={item.id} type={item.food_type} />

        ))}
      </div>
      <div className={`w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6
         transition-all duration-500 ${showCart ? "translate-x-0" : "translate-x-full"}`}>
        <header className='w-[100%] flex justify-between items-center'>
          <span className='text-green-400 text-[18px] font-semibold'>Order items</span>
          <ImCross className='w-[30px] h-[20px] text-green-400 text-[18px] 
          font-semibold cursor-pointer hover:text-gray-600' onClick={() => setShowCart(false)} />
        </header>
      </div>
    </div>
  )
}

export default Home
