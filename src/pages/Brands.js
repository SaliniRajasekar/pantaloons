import React from 'react'
import { Carousel,Row,Col } from 'react-bootstrap';
const Brands = () => {
  return (
    <div style={{paddingTop:"100px"}}>
     <div className='d-flex justify-content-center p-3 gap-4 w-100'>
     <div className="text-center" style={{ position: "relative", display: "inline-block" }}>
  
  <img className='brands '
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_honey_brandinfocus_jpg.jpg.transform/i250x250/image.jpeg"
    alt="brand"
    
  />
  <img  className='brandlogo'
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2025-2026/apr-25/9-apr/homepage/trending-styles/new/20251004_honey_brands_logos_jpg.jpg.transform/i182x61/image.jpeg"
    alt=" Logo"
  />
</div>

<div className="text-center" style={{ position: "relative", display: "inline-block" }}>
  
  <img className='brands '
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_rangmanch_brandinfocus_jpg.jpg.transform/i250x250/image.jpeg"
    alt="brand"
    
  />
  <img  className='brandlogo'
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2025-2026/apr-25/9-apr/homepage/trending-styles/new/20251004_rangmanch_brands_logos_jpg.jpg.transform/i182x61/image.jpeg"
    alt=" Logo"
  />
</div>
<div className="text-center" style={{ position: "relative", display: "inline-block" }}>
  
  <img className='brands '
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_people_brandinfocus_jpg.jpg.transform/i250x250/image.jpeg"
    alt="brand"
    
  />
  <img  className='brandlogo'
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2025-2026/apr-25/9-apr/homepage/trending-styles/new/20251004_peregrine_brands_logos_jpg.jpg.transform/i182x61/image.jpeg"
    alt=" Logo"
  />
</div>
<div className="text-center" style={{ position: "relative", display: "inline-block" }}>
  
  <img className='brands '
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_peregrine_brandinfocus_jpg.jpg.transform/i250x250/image.jpeg"
    alt="brand"
    
  />
  <img  className='brandlogo'
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2025-2026/apr-25/9-apr/homepage/trending-styles/new/20251004_people_brands_logos_jpg.jpg.transform/i182x61/image.jpeg"
    alt=" Logo"
  />
</div>
<div className="text-center" style={{ position: "relative", display: "inline-block" }}>
  
  <img className='brands '
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_sf_jeans_brandinfocus_jpg.jpg.transform/i250x250/image.jpeg"
    alt="brand"
    
  />
  <img  className='brandlogo'
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2025-2026/apr-25/9-apr/homepage/trending-styles/new/20251004_sfjeans_brands_logos_jpg%20-%20Copy.jpg.transform/i182x61/image.jpeg"
    alt=" Logo"
  />
</div>
</div>
<div className="mt-5 text-center">
        <h3 className="fw-light mb-4" style={{ fontFamily: "serif" }}>
          Fresh styles on the block
        </h3>

        <Carousel indicators={false} interval={null}>
          <Carousel.Item>
            <div className="d-flex justify-content-center gap-4">
              <div>
                <img
                  src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_women_freshstyles_jpg.jpg.transform/i324x421/image.jpeg"
                  alt="Style 1"
                  style={{ width: "200px", borderRadius: "12px" }}
                />
                <h6 className="mt-2">Indus Route</h6>
                <p className="text-muted">Ethnic Edit</p>
              </div>
              <div>
                <img
                  src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_men2_freshstyles_jpg.jpg.transform/i324x421/image.jpeg"
                  alt="Style 2"
                  style={{ width: "200px", borderRadius: "12px" }}
                />
                <h6 className="mt-2">Akkriti</h6>
                <p className="text-muted">New Styles</p>
              </div>
              <div>
                <img
                  src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_kids_freshstyles_jpg.jpg.transform/i324x421/image.jpeg"
                  alt="Style 3"
                  style={{ width: "200px", borderRadius: "12px" }}
                />
                <h6 className="mt-2">7ALT</h6>
                <p className="text-muted">New Arrivals</p>
              </div>
              <div>
                <img
                  src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2024-2025/mar25/3-mar/20250303_men_freshstyles_jpg.jpg.transform/i324x421/image.jpeg"
                  alt="Style 4"
                  style={{ width: "200px", borderRadius: "12px" }}
                />
                <h6 className="mt-2">Pantaloons Junior</h6>
                <p className="text-muted">New Launches</p>
              </div>
            </div>
          </Carousel.Item> 
        </Carousel>
      </div>
      <div className='d-flex p-2 justify-content-between'>
        <div>
          <h3>Shop the Look</h3>
        </div>
          <div>
          <ul className='list-unstyled d-flex justify-content-inline'>
            <li className=''><button className='btn btn-warning'>Women</button></li>
            <li><button className='btn btn-light'>Men</button></li>
            <li><button className='btn btn-light'>Kids</button></li>
          </ul>
          </div>
        </div>
      <div className='d-flex justify-content-center p-1 gap-3 w-100'>
        
     <div className="text-center" style={{ position: "relative", display: "inline-block" }}>
  
  <img className='style '
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/categorypage/fy-2024-2025/sep'25/week1/stl/women/20252608_STL_Look1_CAT_Women_Web_jpg.jpg.transform/i439x600/image.jpeg"
    alt="shop"
    
  />
  <img  className='look'
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2023-2024/nov-23/stl-category/men/20231030-ShopLook1.jpg.transform/i182x61/image.jpeg"
    alt=" Looks"
  />
</div>

<div className="text-center" style={{ position: "relative", display: "inline-block" }}>
  
  <img className='style '
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/categorypage/fy-2024-2025/sep'25/week1/stl/women/20252608_STL_Look2_CAT_Women_Web_jpg.jpg.transform/i439x600/image.jpeg"
    alt="shop"
    
  />
  <img  className='look'
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2023-2024/nov-23/stl-category/men/20231030-ShopLook2.jpg.transform/i182x61/image.jpeg"
    alt=" looks"
  />
</div>
<div className="text-center" style={{ position: "relative", display: "inline-block" }}>
  
  <img className='style '
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/categorypage/fy-2024-2025/sep'25/week1/stl/women/20252608_STL_Look3_CAT_Women_Web_jpg.jpg.transform/i439x600/image.jpeg"
    alt="shop"
    
  />
  <img  className='look'
    src="https://publish-p33712-e119997.adobeaemcloud.com/content/dam/adityabirlafashionandretailprogram/homepage/fy-2023-2024/nov-23/stl-category/men/20231030-ShopLook3.jpg.transform/i182x61/image.jpeg"
    alt=" looks "
  />
</div>
</div>
<br/>
<Row className="text-center  g-4">
  <h2>Trending Now</h2>
              <Col>
              <div  style={{ position: "relative", display: "inline-block" }}>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1157313-21845735.jpg?auto=format&w=380"
                  className="img-fluid"
                  alt="Product "
                  style={{ width: "200px", height: "auto", borderRadius: "10px" }}
                 />
                 <img src='https://imagescdn.pantaloons.com/img/app/brands/pantaloons/icons/like.svg' alt='like'
                  style={{
                    width: "45px",
                    height: "45px",
                    position: "absolute",
                    top: "280px",
                    right: "10px",
                    borderRadius: "50%",
                    backgroundColor: "white",
                    padding: "8px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    cursor: "pointer",
                    zIndex: 10,
                  }}/> 
                 </div>
                <p className="mt-2 fw-semibold">MARGOLD LANE</p>
                <p className="mb-1">Red Sheer Embellished Kaften Top</p>
                <p className="mb-0">
                  <span className="fw-bold">₹3499 </span>
                </p>
              </Col>

              <Col>
              <div  style={{ position: "relative", display: "inline-block", }}>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1144380-20746301.jpg?auto=format&w=380"
                  className="img-fluid"
                  alt="Product "
                  style={{ width: "200px", height: "auto",borderRadius: "10px" }}
                />
                <img src='https://imagescdn.pantaloons.com/img/app/brands/pantaloons/icons/like.svg' alt='like'
                  style={{
                    width: "45px",
                    height: "45px",
                    position: "absolute",
                    top: "280px",
                    right: "10px",
                    borderRadius: "50%",
                    backgroundColor: "white",
                    padding: "8px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    cursor: "pointer",
                    zIndex: 10,
                  }}/> 

               </div>
                <p className="mt-2 fw-semibold">RANGMANCH</p>
                <p className="mb-1">Beige Watercolour Floral Print A-line Kurta</p>
                <p className="mb-0">
                  <span className="fw-bold">₹1217 </span>
                  <span className="text-muted text-decoration-line-through">₹1299 </span>
                  <span className="text-danger fw-semibold">6% OFF</span>
                </p>
              </Col>

              <Col>
              <div  style={{ position: "relative", display: "inline-block" }}>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1139136-20463178.jpg?auto=format&w=380"
                  className="img-fluid"
                  alt="Product "
                  style={{width: "200px", height: "auto" ,borderRadius: "10px"}}
                />
                <img src='https://imagescdn.pantaloons.com/img/app/brands/pantaloons/icons/like.svg' alt='like'
                  style={{
                    width: "45px",
                    height: "45px",
                    position: "absolute",
                    top: "280px",
                    right: "10px",
                    borderRadius: "50%",
                    backgroundColor: "white",
                    padding: "8px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    cursor: "pointer",
                    zIndex: 10,
                  }}/> 

               </div>
                <p className="mt-2 fw-semibold">AKKRITI</p>
                <p className="mb-1">Pink Sleeveless Floral Printed Fit</p>
                <p className="mb-0">
                  <span className="fw-bold">₹1592 </span>
                  <span className="text-muted text-decoration-line-through">₹1699 </span>
                  <span className="text-danger fw-semibold">6% OFF</span>
                </p>
              </Col>
              
              <Col>
              <div  style={{ position: "relative", display: "inline-block" }}>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1156675-21837444.jpg?auto=format&w=380"
                  className="img-fluid"
                  alt="Product "
                  style={{ width: "200px", height: "auto",borderRadius: "10px" }}
                />
                  <img src='https://imagescdn.pantaloons.com/img/app/brands/pantaloons/icons/like.svg' alt='like'
                  style={{
                    width: "45px",
                    height: "45px",
                    position: "absolute",
                    top: "280px",
                    right: "10px",
                    borderRadius: "50%",
                    backgroundColor: "white",
                    padding: "8px",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                    cursor: "pointer",
                    zIndex: 10,
                  }}/> 

               </div>
                <p className="mt-2 fw-semibold">RANGMANCH</p>
                <p className="mb-1">Yellow Embroidered  Kurta wide</p>
                <p className="mb-0">
                  <span className="fw-bold">₹3299 </span>
                  
                </p>
              </Col>
            </Row>
            <br/>
            <h2 className='p-3 text-center'>Deals You'll Love!</h2>
            <div className="d-flex justify-content-center gap-4 flex-wrap text-center p-4">
              <div>
                <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20252006_dresses_brandpage_dealsyoulllove_web_jpg?&wid=326&fit=wrap' alt='' style={{width:"200px",height:"200px",borderRadius:"20px"}}/>
                <div className='text-center'
                style={{
                  width:"200px",
                  borderTop: "4px solid orange",
                  borderBottomLeftRadius: "20px",
                  borderBottomRightRadius: "20px",
                  marginTop: "-1px", // joins perfectly with image
                  backgroundColor: "#fff",
                  padding: "10px 0",
                }}>
                <p><span className='fw-bold'>DRESSES</span></p>
                <p>Shop Now</p>
                </div>
              </div>
              <div>
                <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250403_kurtas_brands_dealsyoulove_app_jpg?wid=326&fit=wrap' alt='' style={{width:"200px",height:"200px",borderRadius:"20px"}}/>
                <div className='text-center'
                style={{
                  width:"200px",
                  borderTop: "4px solid orange",
                  borderBottomLeftRadius: "20px",
                  borderBottomRightRadius: "20px",
                  marginTop: "-1px", // joins perfectly with image
                  backgroundColor: "#fff",
                  padding: "10px 0",
                }}>
                <p><span className='fw-bold'>KURTAS</span></p>
                <p>Shop Now</p>
                </div>
              </div>
              <div>
                <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250403_tshirts_brands_dealsyoulove_app_jpg?wid=326&fit=wrap' alt='' style={{width:"200px",height:"200px",borderRadius:"20px"}}/>
                <div className='text-center'
                style={{
                  width:"200px",
                  borderTop: "4px solid orange",
                  borderBottomLeftRadius: "20px",
                  borderBottomRightRadius: "20px",
                  marginTop: "-1px", 
                  backgroundColor: "#fff",
                  padding: "10px 0",
                }}>
                <p><span className='fw-bold'>T-SHIRTS</span></p>
                <p>Shop Now</p>
                </div>
              </div>
              
              <div>
                <img src='https://s7ap1.scene7.com/is/image/adityabirlafashion/20250403_footwear_brands_dealsyoulove_app_jpg?wid=326&fit=wrap' alt='' style={{width:"200px",height:"200px",borderRadius:"20px"}}/>
                <div className='text-center'
                style={{
                  width:"200px",
                  borderTop: "4px solid orange",
                  borderBottomLeftRadius: "20px",
                  borderBottomRightRadius: "20px",
                  marginTop: "-1px", 
                  backgroundColor: "#fff",
                  padding: "10px 0",
                }}>
                <p><span className='fw-bold'>FOOT-WEAR</span></p>
                <p>Shop Now</p>
                </div>
              </div>
            </div>
    </div>
  )
}

export default Brands
