import React, { useContext, useEffect } from 'react'
  import { MdFastfood } from "react-icons/md"; 
  import { MdFindInPage } from "react-icons/md";
  import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from '../Context/Usecontext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';
function Nav() {
  let{input,setinput,cate,setcate,cart,setshowcart}=useContext(dataContext)
  useEffect(()=>{
     let newlsit=food_items.filter((item)=>item.food_name.toLowerCase().includes(input.toLowerCase()))
     setcate(newlsit)
  },[input, setcate]);
    let items =useSelector(state=>state.cart)
    console.log(items);
    
  return (
    <div className='w-full h-[100px] flex justify-between items-center gap-3 sm:gap-6 px-4' >
    <div className=' w-12 h-12 sm:w-[70px] sm:h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl  '>
     <MdFastfood  className='w-[30px] h-[30px] text-green-500'/>
    </div>

    <form className='flex-1 min-w-0 max-w-[800px]  bg-white flex items-center gap-[10px] px-5 rounded-md shadow-xl ' onSubmit={(e)=>e.preventDefault()}>
   <MdFindInPage  className='text-green-500 h-[30px] w-[30px] '/>
   <input type='text' placeholder='Search iteams....' className=' w-full min-w-0 flex-1  outline-none text-[16px] md:text-[20px]' onChange={(e)=>setinput(e.target.value)} value={input}></input>
    </form>
    <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative' onClick={()=>{
      setshowcart(true)
    }}>
      <span className='absolute top-0 right-1 text-green-500 font-bold text-[18px]'>{items.length}</span>
  <FiShoppingBag   className='w-[27px] h-[27px] md:h-[20px] md:w-[20px]  text-green-500 shadow-xl cursor-pointer'/>
    </div>
    </div>
  )
}

export default Nav