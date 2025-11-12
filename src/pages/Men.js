import React from 'react';
import { Carousel } from 'react-bootstrap';

const Men = () => {
  return (
    <div style={{paddingTop:"100px"}}>
      <div className='d-flex justify-content-start gap-4 w-100'>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_AW25_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>AW25 Styles</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Ethnic_Wear_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Ethnic Wear</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Tshirts_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>T-shirts</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20251010_Formal_Shirts_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Formal Shirts</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Active_wear_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Active Wear</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Blazer_suits_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Shirts</p>
      </div>
   
     </div>
     <div className='d-flex justify-content-start gap-4'>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Jeans_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Jeans</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Trousers_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Trousers</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Innerwear_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Inner Wears</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Footwear_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Footwear</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Wimter_wear_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Winter Wear</p>
      </div>
      <div className='text-center'>
        <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250910_Belt_Wallet_Men_CLP2_thumbnails_Web_Jpg?&wid=346&fit=wrap' alt='' style={{width:173,height:173,borderRadius: 20}}/>
        <p>Belt</p>
      </div>
     </div>

    <div className='p-4'>
<Carousel fade interval={4000}>  
  <Carousel.Item>
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        height: "100vh",
        backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20252310_Formals_Men_CLP2_Hero_Banner_Web?&wid=1366&fit=wrap')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
      }}
    >
    
    </div>
  </Carousel.Item>

  
  <Carousel.Item>
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        height: "100vh",
        backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20251015_Cat_NPT_Men_Web_03?&wid=1366&fit=wrap')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
      }}
    >
      
    </div>
  </Carousel.Item>

  
  <Carousel.Item>
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        height: "100vh",
        backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20252310_Footwear_Men_CLP2_Hero_Banner_Web?&wid=1366&fit=wrap')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
      }}
    > 
    </div>
  </Carousel.Item>
</Carousel>
</div>           
<div>
  <h3 className='text-center fw-10'>Just In</h3>
  <hr/>
  <div className='text-center'>
  <button
  className="btn btn-info w-50"
  style={{ boxShadow: "2px 3px 3px 3px rgba(0,0,0,0.2)" }}
>
  What's Hot
</button>
<div className='d-flex justify-content-between p-2'>
  <button className=' btn border border-dark w-20 h-25 '>Shirt</button>
  <button className='btn border border-dark w-20 h-25'>T-Shirt</button>
  <button className='btn border border-dark w-20 h-25'>Trousers</button>
  <button className='btn border border-dark w-20 h-25'>Accessories</button>
  <button className='btn border border-dark w-20 h-25'>Kurtas</button>
  <button className='btn border border-dark w-20 h-25'>SweatShirts</button>
  <button className='btn border border-dark w-20 h-25'>Shorts</button>
  <button className='btn border border-dark w-20 h-25'>Jeans</button>
  <button className='btn border border-dark w-20 h-25'>Casual Shoes</button>
  <button className='btn border border-dark w-20 h-25'>Blazers</button>
  <button className='btn border border-dark w-20 h-25'>Flip Flops</button>
</div>
</div>
<div>
 <ul  className="d-flex justify-content-between align-items-center list-unstyled gap-4 p-3 bg-light shadow-sm">
  <li style={{width:'200px'}}>
    <h3>Just In</h3>
    <h1>720</h1>
    <p>NEW STYLES JUST LANDED</p>
    <button className='text-primary btn btn-rounded-2'>Shop Now</button>
  </li>
      <li ><img src='https://imagescdn.pantaloons.com/img/app/product/1/1161593-21931629.jpg?auto=format&w=380' alt=''style={{width:"180px"}}/>
      <h5>SF Jeans</h5>
      <p>Off White peanut Graphic.. </p>
      <span>₹899</span>
      </li>
      <li><img src='https://imagescdn.pantaloons.com/img/app/product/1/1161640-21931692.jpg?auto=format&w=380' alt='' style={{width:"180px"}}/>
      <h5>PEOPLE</h5>
      <p>Charcoal graphic SweatShirt</p>
      <span>₹999</span>
      </li>
      <li><img src='https://imagescdn.pantaloons.com/img/app/product/1/1161656-21931797.jpg?auto=format&w=380' alt='' style={{width:"180px"}}/>
      <h5>SF Jeans</h5>
      <p>Mint Naruto Oversi..</p>
      <span>₹899</span>
      </li>
      <li><img src='https://imagescdn.pantaloons.com/img/app/product/1/1161637-21931678.jpg?auto=format&w=380' alt='' style={{width:"180px"}}/>
      <h5>PEOPLE</h5>
      <p>Green OverSized Sh..</p>
      <span>₹999</span>
      </li>
    </ul>
 </div>
</div>
<center><h3>Shop The Look</h3></center>
<div
  style={{
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: "25px",
    padding: "20px",
  }}
>
  
  <div style={{ position: "relative", width: "300px", height: "200px" }}>
    <img className='line'
      src="https://s7ap1.scene7.com/is/image/adityabirlafashion/20253009_STL_Look1_Men_CLP2_Web_jpg?&wid=400&fit=wrap"
      alt=""
    />
    <button class='button'>
      Shop All
    </button>
  </div>

  
  <div style={{ position: "relative", width: "400px", height: "300px" }}>
    <img className='line'
      src="https://s7ap1.scene7.com/is/image/adityabirlafashion/20251209_STL_Look2_Men_CLP2_Web_jpg?&wid=400&fit=wrap"
      alt=" Festive"
      />
    <button class='button'>
      Shop All
    </button>
  </div>
  <div style={{ position: "relative", width: "400px", height: "400px"  }}>
    <img class='line'
      src="https://s7ap1.scene7.com/is/image/adityabirlafashion/20251209_STL_Look1_Men_CLP2_Web_jpg?&wid=400&fit=wrap"
      alt="Festive Collection"

    />
    <button class='button'>
      Shop All
    </button>
  </div>


  <div style={{ position: "relative", width: "400px", height: "300px" }}>
    <img class='line'
      src="https://s7ap1.scene7.com/is/image/adityabirlafashion/20253009_STL_Look2_Men_CLP2_Web_jpg?&wid=400&fit=wrap"
      alt="Men Festive"
  
    />
    <button class='button'>
      Shop All
    </button>
  </div>
<div style={{ position: "relative", width: "300px", height: "200px" }}>
    <img class='line'
      src="https://s7ap1.scene7.com/is/image/adityabirlafashion/20252207_STL5_CLP2_Men_web_jpg?&wid=400&fit=wrap"
      alt="Men Festive"
     
    />
    <button class='button'>
      Shop All
    </button>
  </div>
</div>
<div>
  </div>
</div>
  )
}

export default Men
