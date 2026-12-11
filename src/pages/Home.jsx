import React, { useContext, useState } from 'react'
import Nav from '../components/Nav';
import { Categories } from './Category';
import Card from '../components/Card';
import { food_items } from '../food';
import { dataContext } from '../Context/Usecontext';
import { ImCross } from "react-icons/im";
import Card2 from '../components/Card2';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

function Home() {
 let{cate,setcate,input,cart,setshowcart}=useContext(dataContext)

  function filter(category){
    if(category==="ALL"){
      setcate(food_items)
    }else{
     let newarry= food_items.filter((item)=>(item.food_category===category))
   setcate(newarry)
    }
  }

 let items=useSelector(State=>State.cart)
 let subtotal=items.reduce((total,items)=>total+items.qty*items.price,0)
let deliveryFee=20;
let tazes=subtotal*0.5/100;
let Total= Math.floor(subtotal+deliveryFee+tazes)
 
  
  return (
    <div className=' bg-slate-200 w-full min-h-screen'>
    <Nav></Nav>
    {!input? <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 px-4 w-full' >
        {Categories.map((item)=>{
          return (
          <div key={item.name} className='h-[140px] w-full flex flex-col items-start justify-start bg-white p-5 text-[20px] font-semibold text-gray-600 hover:bg-green-200 rounded-lg shadow-xl cursor-pointer transition-all duration-200 ' 
        onClick={()=>filter(item.name)} >`                                                    `
     {item.image}
       {item.name}
          </div>
          )
})}
      </div>:null}
     
 <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 px-4 w-full pt-8 pb-8'>
  {cate.length>0? cate.map((item)=>(
    <Card name={item.food_name} image={item.food_image} price={item.price} id={item.id} type={item.food_type}/>
  )):<div>No dish found</div>}
 
 </div>
 <div className={`  w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500  overflow-auto ${cart ?"translate-x-0":"translate-x-full"}`}>
  <header className='w-[100%] flex justify-between items-center' >
<span className='text-[18px] font-bold text-green-400'>Order iteams </span>

<ImCross  className='text-[18px] font-semibold text-green-400 cursor-pointer hover:text-gray-600' onClick={()=>{
  setshowcart(false)
    
}
} />
  </header>
  {items.length>0? <>
  <div className='w-full mt-9 flex flex-col gap-8'>
  {items.map((items)=>(
    <Card2 name={items.name}price={items.price} image={items.image} id={items.id} qty={items.qty}/>
  ))}
  {/* <Card2></Card2> */}
 </div>
 <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8'>
  <div className='w-full flex justify-between items-center'>
    <span className='text-lg text-gray-600 font-semibold'>subtotal </span>
    <span className='text-green-400 font-semibold text-md'>Rs{subtotal }/-</span>
  </div>
   <div>
     <div className='w-full flex justify-between items-center'>
    <span className='text-lg text-gray-600 font-semibold'>deliveryFee </span>
    <span className='text-green-400 font-semibold text-md'>Rs{deliveryFee }/-</span>
  </div>
  
   </div>
    <div>
      <div className='w-full flex justify-between items-center'>
    <span className='text-lg text-gray-600 font-semibold'>tazes </span>
    <span className='text-green-400 font-semibold text-md'>Rs{tazes }/-</span>
  </div>
    </div>
 
 </div>

 <div className='w-full flex justify-between items-center p-9'>
    <span className='text-2xl text-gray-600 font-semibold'>Total </span>
    <span className='text-green-400 font-semibold text-2xl'>Rs{Total }/-</span>
  </div>

<button className=' w-[100%] bg-green-500  p-3 rounded-lg text-white hover:bg-green-400 transition-all shadow-lg cursor-pointer'onClick={()=>{
  toast.success("Place Order...")
}}>Place holder</button>
 </>:
 <div className='text-center text-2xl text-green-500 font-semibold pt-5'>
  Empty Cart
  </div>
  }
  
 </div>
    </div>
  )
}

export default Home