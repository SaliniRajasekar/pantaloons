import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {addToCart} from '../redux/Cartslice'
const Wishlist = () => {
  
  const products = [
    { id: 1,name: 'Dresses', img: 'https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Dresses_Women_CLP2_Thumbnails_Web_Jpg?&wid=346&fit=wrap'},
    { id: 2, name: 'Ethnic Wear', img: 'https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_EthnicWear_Women_CLP2_Thumbnails_Web_Jpg?&wid=346&fit=wrap' },
    { id: 3, name: 'Winterwear', img: 'https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Winterwear_Women_CLP2_Thumbnails_Web_Jpg?&wid=346&fit=wrap' }
  ]
const cardProduct = useSelector((state)=>state.cart.cartItem) 
const dispatch = useDispatch()

const addCart =(item)=>{
  dispatch(addToCart(item))
}
  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Products</h1>
      <div className="d-flex flex-wrap justify-content-center gap-3">
        
        {products.map((item)=>(
          <div key={item.id}  className="text-center border rounded p-3 shadow-sm" style={{ width: '180px' }}>
            <img src={item.img} alt=''
            className="img-fluid rounded mb-2" 
              style={{ height: '150px', objectFit: 'cover' }}
            />
            {
              cardProduct.find((items)=>items.id === item.id)?
              <button className='btn btn-info' disabled>Added to cart</button>:
              <button onClick={() => addCart(item)}>Add to cart </button>

            }
          </div>
        ))}
      </div>
    </div>
  )
}
export default Wishlist
