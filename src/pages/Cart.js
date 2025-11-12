import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { deleteFromCart } from '../redux/Cartslice'
const Cart = () => {
    const cardProduct = useSelector((state)=>state.cart.cartItem) 
    const dispatch = useDispatch()
    
    const deleteCart =(item)=>{
      dispatch(deleteFromCart(item))
    }
  return (
    <div className='container p-5'>
      <h1 className='text-center'>Products</h1>
      <div className="d-flex justify-content-start gap-5">
        {
         cardProduct.map((item) => (
        <div key={item.id}  className="text-center border rounded p-3 shadow-sm" style={{ width: '180px' }}>
            <img src={item.img} className="img-fluid rounded mb-2" alt=''
              style={{ height: '150px', objectFit: 'cover' }}/>
            <button onClick={()=>deleteCart(item)}>Delete From cart</button>

        </div>
      ))
        }
    </div>
    </div>
  )
}

export default Cart
