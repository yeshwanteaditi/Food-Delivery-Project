import { createSlice } from "@reduxjs/toolkit";
const cartSlice=createSlice({
  name:"CART",
  initialState:[],
  reducers:{
    AddItem:(state,action)=>{
       let exsitatem=state.find((items)=>items.id===action.payload.id)
       if(exsitatem){
       return state.map((items)=>(items.id===action.payload.id?{...items,qty:items.qty+1}:items))   
       }else{
 state.push(action.payload)
       }
       
    },
RemoveItem:(state,action)=>{
  return state.filter((items)=>items.id!==action.payload)
},
IncreamentQty:(state,action)=>{
let exsitatem=state.find((items)=>items.id===action.payload)
if(exsitatem){
  exsitatem.qty+=1;
}
},
DecreamentQty:(state,action)=>{
let exsitatem=state.find((items)=>items.id===action.payload)
if(exsitatem){
  exsitatem.qty-=1;
}
}
  }
})
export const {AddItem,RemoveItem,IncreamentQty,DecreamentQty}=cartSlice.actions
export default cartSlice.reducer