import React from 'react'
import { Carousel } from 'react-bootstrap';
const Home = () => {
  return (
    <div style={{paddingTop:"60px"}}> 

<div style={{position:"relative"}}>
<Carousel fade interval={4000}>
  <Carousel.Item>
    <img
      className="d-block w-100"
      src="https://s7ap1.scene7.com/is/content/adityabirlafashion/20251310_Samantha_HP_HeroBanner_Web_gif?&wid=1080&fit=wrap"
      alt="First slide"
      style={{height: "100vh", objectFit: "cover"}}
    />
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="d-block w-100"
      src="https://s7ap1.scene7.com/is/image/adityabirlafashion/20251009_Denim_Web_02?&wid=1366&fit=wrap"
      alt="Second slide"
      style={{height: "100vh", objectFit: "cover"}}
    />
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="d-block w-100"
      src="https://s7ap1.scene7.com/is/image/adityabirlafashion/20251009_Beauty_Web_05?&wid=1366&fit=wrap"
      alt="Third slide"
      style={{height: "100vh", objectFit: "cover"}}
    />
  </Carousel.Item>
</Carousel>

</div>

<div>
    <ul className="d-flex justify-content-between align-items-center list-unstyled gap-4 p-3 bg-light shadow-sm">
      <li className='text-center'><img src='https://anarkalisuit.in/cdn/shop/files/RoyalPurple17-MeterFlairAnarkaliDress3_98db788c-7c6e-49b3-adda-9fc6259ae3c0.jpg?v=1753096435' alt=''style={{width:"200px"}}/>
      <p>Women</p>
      </li>
      <li className='text-center'><img src='https://imagescdn.allensolly.com/img/app/product/3/39748210-15741036.jpg?auto=format&w=390' alt='' style={{width:"200px"}}/>
      <p>Western</p>
      </li>
      <li className='text-center'><img src='https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/28219632/2024/3/12/2f53aaab-40e1-4c5b-8148-6ad150e5f4341710256687634CampusSutraMenClassicOpaqueCheckedCasualShirt2.jpg' alt='' style={{width:"200px"}}/>
      <p>Mens</p>
      </li>
      <li className='text-center'><img src='https://textilemela.com/images/product/sub_images/2022/07/balaji-emporium-presents-cotton-mens-shirt-women-kurti-dress-combo-casual-traditional-wear-collection-466u-1-2022-07-28_12_32_19.jpeg' alt='' style={{width:"200px"}}/>
      <p>Couples</p>
      </li>
    </ul>
  </div>
    <div className="container py-4">
  <div className="row g-4  justify-content-around align-items-center">
    
    <div className="col-md-4 col-lg-3">
      <div className="card text-center " style={{ width: "300px" }}>
        <img
          src="https://d1fufvy4xao6k9.cloudfront.net/images/blog/posts/2025/06/hockerty_a_woman_wearing_a_gray_oversized_slouchy_one_shoulde_ccd5b1b0-920b-4f3c-acc4-cfe67adb04a3_3.jpg"
          alt="Court Chic"
          className="card-img-top"
        />
        <div className="cards card-body border border-2 bg-light">
          <h5 className="card-title fw-bold">Court Chic</h5>
          <p className="card-text text-muted mb-2">Sporty styles made for her</p>
          <p className="fw-bold text-success">SHOP NOW</p>
        </div>
      </div>
    </div>

    
    <div className="col-md-4 col-lg-3">
      <div className="card text-center" style={{ width: "300px" }}>
        <img
          src="https://pictures.kartmax.in/live/inside/800x800/sites/9s145MyZrWdIAwpU0JYS/product-images/levis_cotton_navy_check_shirt_for_men_173331589532874_0606_1.jpg"
          alt="Future Form"
          className="card-img-top"
        />
        <div className="cards card-body border border-2 bg-light">
          <h5 className="card-title fw-bold">Future Form</h5>
          <p className="card-text text-muted mb-2">Modern check & graphic edits</p>
          <p className="fw-bold text-success">SHOP NOW</p>
        </div>
      </div>
    </div>
  </div>

  
  <div className="row g-4 justify-content-around mt-3">
  
    <div className="col-md-4 col-lg-3">
      <div className="card text-center" style={{ width: "300px" }}>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDsufUE71a_LLqnAjjAOMwrXWx6bo6ytmrmw&s"
          alt="Wild Wonder"
          className="card-img-top"
        />
        <div className="cards card-body border border-2 bg-light">
          <h5 className="card-title fw-bold">Wild Wonder</h5>
          <p className="card-text text-muted mb-2">Adventure-ready for kids</p>
          <p className="fw-bold text-success">SHOP NOW</p>
        </div>
      </div>
    </div>

          
    <div className="col-md-4 col-lg-3">
      <div className="card text-center" style={{ width: "300px" }}>
        <img
          src="https://iansportalimages.s3.amazonaws.com/ianslive_watermark/202508283493770.jpg"
          alt="Star Picks"
          className="card-img-top"
        />
        <div className="cards card-body border border-2 bg-light">
          <h5 className="card-title fw-bold">Star Picks</h5>
          <p className="card-text text-muted mb-2">Ananya's festive favourites </p>
          <p className="fw-bold text-success">SHOP NOW</p>
        </div>
      </div>
    </div>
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
      src="https://apisap.fabindia.com/medias/20244872-01.jpg?context=bWFzdGVyfGltYWdlc3wyMTE1OTJ8aW1hZ2UvanBlZ3xhREV5TDJnMU5DOHhNVGd3T1RZNE9EQTBOamM1T1Rndk1qQXlORFE0TnpKZk1ERXVhbkJufGNlMzA4NmJkMDE0ZTFlOTU0NzcwYmQ0OTM2ZjhkZjcyMGEzNTBkMDE5Yjc4MzRkOWZiMjUzOWE1N2ZhMTBmYTU&aio=w-400"
      alt="Men Ethnic"
    />
    <button class='button'>
      Shop All
    </button>
  </div>

  
  <div style={{ position: "relative", width: "400px", height: "300px" }}>
    <img className='line'
      src="https://www.libas.in/cdn/shop/files/peach-self-design-silk-blend-straight-kurta-with-dupatta-libas-2.jpg?v=1759497635&width=1080"
      alt="Women Festive"
      />
    <button class='button'>
      Shop All
    </button>
  </div>
  <div style={{ position: "relative", width: "400px", height: "400px" }}>
    <img className='line'
      src="https://iansportalimages.s3.amazonaws.com/ianslive_watermark/202508283493770.jpg"
      alt="Festive Collection"

    />
    <button class='button'>
      Shop All
    </button>
  </div>


  <div style={{ position: "relative", width: "400px", height: "300px" }}>
    <img className='line'
      src="https://medias.utsavfashion.com/media/catalog/product/cache/1/small_image/295x/040ec09b1e35df139433887a97daa66f/e/m/embroidered-art-silk-kurta-jacket-set-in-light-green-v1-mly650.jpg"
      alt="Women Festive"
  
    />
    <button class='button'>
      Shop All
    </button>
  </div>
<div style={{ position: "relative", width: "300px", height: "200px" }}>
    <img className='line'
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXC5T8cS1Vj9jZURylNU912n-Q6ZJR_uCwcg&s"
      alt="Women Festive"
     
    />
    <button class='button'>
      Shop All
    </button>
  </div>
</div>
<div>
</div>
  

<div>
 <center><h1>New Arrivals</h1></center>
 <div className='d-flex justify-content-center gap-4  '>
  <button className='btn btn-info rounded-2'>All</button>
  <button className='btn btn-light rounded-2 border border-dark'>Women</button>
  <button  className='btn btn-light rounded-2 border border-dark'>Men</button>
  <button  className='btn btn-light rounded-2 border border-dark'>Boys</button>
  <button  className='btn btn-light rounded-2 border border-dark'>Girls</button>
  <button  className='btn btn-light rounded-2 border border-dark'>Baby</button>
  <button  className='btn btn-light rounded-2 border border-dark'>Beauty</button>
 </div>
 <div>
 <ul  className="d-flex justify-content-between align-items-center list-unstyled gap-4 p-3 bg-light shadow-sm">
  <li style={{width:'200px'}}>
    <h3>Just In</h3>
    <h1>1914</h1>
    <p>NEW STYLES JUST LANDED</p>
    <button className='text-primary btn btn-rounded-2'>Shop Now</button>
  </li>
      <li ><img src='https://images.meesho.com/images/products/470403593/gsmxr_512.webp?width=512' alt=''style={{width:"180px"}}/>
      <h5>Global Dessi</h5>
      <p>Black Printed Viscose Rayo...</p>
      <span>₹7840</span>
      </li>
      <li><img src='https://assets.digitalcontent.marksandspencer.app/images/w_2560,q_auto,f_auto/MS_10_T18_8637_F0_X_EC_0/Lyocell-Rich-Knee-Length-Shirt-Dress' alt='' style={{width:"180px"}}/>
      <h5>AND</h5>
      <p>Navy Knee Length Fo..</p>
      <span>₹3456</span>
      </li>
      <li><img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRIMusTueBB6iospYBS9JxKs5rb4jrXVuFKw&s' alt='' style={{width:"180px"}}/>
      <h5>Global Dessi</h5>
      <p>Medium bluetop and whit...</p>
      <span>₹2890</span>
      </li>
      <li><img src='https://www.westside.com/cdn/shop/files/301030668NAVYIVORYPRINT_1.jpg?v=1754475794' alt='' style={{width:"180px"}}/>
      <h5>AND</h5>
      <p>Navy striped casual Thre...</p>
      <span>₹1990</span>
      </li>
    </ul>
 </div>
 </div>
 <div className='p-4'>
  <iframe width="100%" height="550" src="https://www.youtube.com/embed/2IIPYPV9oZ4?si=pz_7QyE5oTLSZCFj" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
 </div>

    </div>
  )
}

export default Home
