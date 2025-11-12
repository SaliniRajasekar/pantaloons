import React from 'react'
import { Row,Col } from 'react-bootstrap'
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
const Footer = () => {
  return (
<div>
<div className="p-4">
  <Row className="d-flex justify-content-center align-items-center gap-2">
    <Col xs="auto">
      <div
        className="text-center d-flex flex-column justify-content-center align-items-center p-2 shadow-sm"
        style={{
          width: "350px",
          height: "200px",
          border: "1px solid #e6e6e6",
          borderRadius: "20px",
        }}
      >
        <p className="mb-3 fw-semibold">Experience in Pantaloons App</p>
        <div className="d-flex justify-content-center">
          <img
            src="https://imagescdn.pantaloons.com/img/app/brands/pantaloons/downloadapp/apple.svg"
            alt="app"
            style={{ width: "100px" }}
          />
          <img
            src="https://imagescdn.pantaloons.com/img/app/brands/pantaloons/downloadapp/google-play.svg"
            alt="app"
            style={{ width: "100px" }}
          />
        </div>
      </div>
    </Col>

    <Col xs="auto">
      <div
        className="text-center d-flex flex-column justify-content-center align-items-center p-2 shadow-sm"
        style={{
          width: "350px",
          height: "200px",
          border: "1px solid #e6e6e6",
          borderRadius: "20px",
        }}
      >
        <p className="mb-3 fw-semibold">Stay In Touch</p>
        <div className="d-flex justify-content-around gap-4">
          <div>
            <img
              src="https://imagescdn.pantaloons.com/img/app/brands/pantaloons/svgicons/faqRedesignSvgIcon/faqinstagram.svg"
              alt="app"
              style={{ width: "20px" }}
            />
            <p style={{ fontWeight: 200, fontSize: "10px" }}>Instagram</p>
          </div>
          <div>
            <img
              src="https://imagescdn.pantaloons.com/img/app/brands/pantaloons/svgicons/faqRedesignSvgIcon/faqtwitter.svg"
              alt="app"
              style={{ width: "20px" }}
            />
            <p style={{ fontWeight: 200, fontSize: "10px" }}>X</p>
          </div>
          <div>
            <img
              src="https://imagescdn.pantaloons.com/img/app/brands/pantaloons/svgicons/faqRedesignSvgIcon/faqfacebook.svg"
              alt="app"
              style={{ width: "10px" }}
            />
            <p style={{ fontWeight: 200, fontSize: "9px" }}>Facebook</p>
          </div>
          <div>
            <img
              src="https://imagescdn.pantaloons.com/img/app/brands/pantaloons/svgicons/faqRedesignSvgIcon/faqyoutube.svg"
              alt="app"
              style={{ width: "20px" }}
            />
            <p style={{ fontWeight: 200, fontSize: "10px" }}>YouTube</p>
          </div>
        </div>
      </div>
    </Col>

    <Col xs="auto">
      <div
        className="text-center d-flex flex-column justify-content-center p-2 shadow-sm"
        style={{
          width: "350px",
          height: "200px",
          border: "1px solid #e6e6e6",
          borderRadius: "20px",
        }}
      >
        <p className="mb-3 fw-semibold p-2">Talk to Us</p>
        <div className="d-flex justify-content-between">
          <p>
            <IoCall /> Call
          </p>
          <p>1800-103-7527 (10am–10pm)</p>
        </div>
        <div className="d-flex justify-content-between">
          <p>
            <MdEmail /> Email
          </p>
          <p>customercare@abfrl.adityabirla.com</p>
        </div>
       

      </div>
    </Col>
  </Row>
</div>


    
    <div className='d-flex justify-content-between' style={{fontSize:"12px"}}>
      <ul className='list-unstyled  p-3 bg-light '>
        <h6>Women</h6>
        <li>Western</li>
        <li>Ethnicwear</li>
        <li>Sports</li>
        <li>Sleepwear</li>
      </ul>
      <ul className='list-unstyled  p-3 bg-light '>
        <h6>Men</h6>
        <li>Sports</li>
        <li>Ethnicwear</li>
        <li>Sports</li>
        <li>Footwear</li>
      </ul>
      <ul className='list-unstyled  p-3 bg-light '>
        <h6>Kids</h6>
        <li>Boys Topwear</li>
        <li>Boys Bottomwear</li>
        <li>Girls Topwear</li>
        <li>Girls BottomWear</li>
        <li>Boys Footwear</li>
        <li>Girls Footwear</li>
        <li>Baby Footwear</li>
      </ul>
      <ul className='list-unstyled  p-3 bg-light '>
        <h6>Home&Living</h6>
        <li>Bath</li>
        <li>Bed</li>
        <li>Decor</li>
        <li>Kitchenwear</li>
      </ul>
      <ul className='list-unstyled  p-3 bg-light'>
        <h6>Brand</h6>
      </ul>
      <ul className='list-unstyled  p-3 bg-light'>
        <h6>Sales</h6>      
        </ul>
        <ul className='list-unstyled  p-3 bg-light'>
          <h6>About</h6>
          <li>About us</li>
          <li>Green Cards</li>
          <li>Store Locator</li>
          <li>Payment center</li>
        </ul>
    </div>
    </div>
  )
}

export default Footer
