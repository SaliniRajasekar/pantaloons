import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    
    <div style={{position:"fixed",width:"100%",height:"60px",top:"0",left:"0",zIndex:"1000"}}>
      <ul className="d-flex justify-content-between align-items-center list-unstyled gap-4  bg-light shadow-sm">
  <h1 className="text-info fw-bold ">Pantaloons</h1>
  <li><Link className='nav-link' to ="/">Home</Link></li>
  <li><Link className="nav-link" to="/women">Women</Link></li>
  <li><Link className="nav-link" to="/men">Men</Link></li>
  <li><Link className="nav-link" to="/kids">Kids</Link></li>
  <li><Link className="nav-link" to="/home-living">Home & Living</Link></li>
  <li><Link className="nav-link" to="/brands">Brands</Link></li>


<li>
<input
            type="text"
            className="form-control"
            placeholder="Search products"
            style={{ width: "200px" }}
          /></li>

    
          <li><Link to="/wishlist">
            <img src="https://png.pngtree.com/png-vector/20190129/ourmid/pngtree-heart-vector-icon-png-image_355895.jpg" alt="Wishlist" style={{ width: "20px" }} />
          </Link></li>
          <li>
          <Link to="/cart">
            <img src="https://www.freeiconspng.com/thumbs/cart-icon/basket-cart-icon-27.png" alt="Cart" style={{ width: "20px" }} />
          </Link></li>
          <li>
          <Link to="/profile">
            <img src="https://p7.hiclipart.com/preview/442/477/305/computer-icons-user-profile-avatar-profile.jpg" alt="Profile" style={{ width: "20px" }} />
          </Link></li>
          <li>
          <Link to="/logo">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNGxzYeja7vCRXYtvptOIQ9WPN_fe5wocoYw&s" alt="Logo" style={{ width: "70px" }} />
          </Link></li>
          
          </ul>

</div>

             
  )
}

export default Nav

