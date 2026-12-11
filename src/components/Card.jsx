import React from 'react'
import image1 from "../assets/image1.avif";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';
function Card({name,image,id,price,type,qty}) {
        let dispatch=useDispatch()
  return (
    <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-green-400 '>
        <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
<img src={image} alt='' className='object-cover'></img>
        </div>
        <div className='text-2xl font-semibold'>
{name}
        </div>
        <div className=' w-full flex justify-between  items-center gap-[100px]'>
<div className=' text-green-500 text-lg font-bold'>Rs {price}</div>
<div className=' flex justify-center items-center gap-2 text-green-500 text-lg font-bold'>{type==="veg"?<LuLeafyGreen />:<GiChickenOven />}<span >{type}</span></div>
        </div>
   <button className=' w-[100%] bg-green-500  p-3 rounded-lg text-white hover:bg-green-400 transition-all shadow-lg cursor-pointer' onClick={()=>{dispatch(AddItem({id:id,name:name,price:price,image:image,qty:1}));
   toast.success("Item added successfully!")
   }
}>Add to dish</button>
    </div>
  )
}

export default Card