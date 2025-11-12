//state managemnet lib
//react - ui lib
//3 CORE CONCEPT - action(type),reducer(dispatch),store 

import {createSlice} from '@reduxjs/toolkit'

const storedItem = localStorage.getItem("cartItem")

const initialState ={
       cartItem : storedItem ? JSON.parse(storedItem):[]
}
const Cartslice = createSlice({
    name:"cart",
    initialState,
    reducers:{
addToCart:(state, action)=>{
    const newItem = action.payload;
    const existItem = state.cartItem.find(item => item.id === newItem.id)
    if(existItem){
        existItem.quantity += newItem.quantity
    }
    else{
        state.cartItem.push({
            id: newItem.id,
            img: newItem.img,
            quantity: newItem.quantity
        })
    }
    localStorage.setItem("cartItem",JSON.stringify(state.cartItem))
},
deleteFromCart:(state,action)=>{
    state.cartItem = state.cartItem.filter((items)=>items.id!==action.payload.id)

    localStorage.setItem("cartItem",JSON.stringify(state.cartItem))
}
    }
})
export default Cartslice.reducer
export const{addToCart,deleteFromCart}= Cartslice.actions