import React from 'react'

import { MdOutlineDeleteForever } from "react-icons/md";
import { useDispatch } from 'react-redux';
import { DecreamentQty, IncreamentQty, RemoveItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';

function Card2({name,id,price,image,qty}) {
    let dispatch=useDispatch()
  return (
    <div className='w-full h-[120px] p-2  shadow-lg flex justify-between items-center'>
        <div  className='w-[60%] h-full flex gap-5'>
            <div className='w-[50%] h-full overflow-hidden rounded-lg'>
     <img src={image} alt='' className='object-cover' ></img>
            </div>
            <div className='w-[40%] h-full flex flex-col gap-3'>
                <div className='text-lg  text-gray-600 font-semibold'>{name} </div>
                <div className='w-[110px] h-[50px] bg-slate-400  flex  rounded-lg overflow-hidden shadow-lg  font-semibold border-2 border-green-400'>
                    <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-200 cursor-pointer' onClick={()=>{
                        qty>1?dispatch(DecreamentQty(id)):qty
                    }}>-</button>
                    <span className='w-[40%] h-full bg-slate-200 flex justify-center items-center text-green-400'>{qty}</span>
                    <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-200 cursor-pointer' onClick={()=>{
                        dispatch(IncreamentQty(id))
                    }}>+</button>
                </div>
            </div>
        </div>
        <div>
            <div className='flex flex-col justify-start items-end gap-5 '>
     <span className='text-xl text-green-400 font-semibold'>{price}/-</span>
  <MdOutlineDeleteForever className='text-red-500 w-[30px] h-[30px] cursor-pointer ' onClick={()=>{dispatch(RemoveItem(id)),toast.success("item removed succesfully")}}/>
            </div>
        </div>
    </div>
  )
}

export default Card2