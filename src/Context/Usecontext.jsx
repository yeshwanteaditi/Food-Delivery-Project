import React, { createContext, useState } from 'react'
import { food_items } from '../food'
export const dataContext=createContext()

function Usecontext({children}) {
     let [cate,setcate]=useState(food_items)
  let[input,setinput]=useState("")
  let[cart,setshowcart]=useState(false)
  let data={
    input,setinput,
    cate ,setcate,
    cart,setshowcart
  }
  return (
    <div>
        <dataContext.Provider value={data}>
       {children}
       </dataContext.Provider>
        </div>
  )
}

export default Usecontext