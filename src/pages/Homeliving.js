import React from 'react'
import { Carousel, Accordion, Col, Row } from 'react-bootstrap'

const Homeliving = () => {
  return (
    <div style={{ paddingTop: "60px" }}>
      <div className='p-5'>
        <h6>Home / Home-Living</h6>
        <Carousel fade interval={4000}>
          <Carousel.Item>
            <div
              className="d-flex flex-column justify-content-center align-items-center text-center"
              style={{
                height: "30vh",
                backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20250610_Spark_Your_Imagination_HP_PLP_Top_Banner_Web_Jpg2?wid=1366&fit=wrap')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                color: "#fff",
              }}
            />
          </Carousel.Item>

          <Carousel.Item>
            <div
              className="d-flex flex-column justify-content-center align-items-center text-center"
              style={{
                height: "30vh",
                backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20252909_Paytm_Mobikwik_Bank_HP_PLP_Top_Banner_Web_jpg?wid=1366&fit=wrap')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                color: "#fff",
              }}
            />
          </Carousel.Item>

          <Carousel.Item>
            <div
              className="d-flex flex-column justify-content-center align-items-center text-center"
              style={{
                height: "30vh",
                backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20250110_GST_All_GOFS_HP_PLP_Top_Banner_Web_Jpg?wid=1366&fit=wrap')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                color: "#fff",
              }}
            />
          </Carousel.Item>
        </Carousel>
      </div>

      <div className="container-fluid py-4">
        <Row>
          
          <Col md={3} className="border-end">
            <h6 className="fw-bold mb-4">FILTER BY</h6>

            <Accordion>
              <Accordion.Item eventKey="0">
                <Accordion.Header>BRAND</Accordion.Header>
                <Accordion.Body>
                  <div><input type="checkbox" /> Anaqa</div>
                  <div><input type="checkbox" /> LIVING SCAPES</div>
                  <div><input type="checkbox" /> Pantaloons Junior</div>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1">
                <Accordion.Header>CATEGORY</Accordion.Header>
                <Accordion.Body>
                  <div><input type="checkbox" /> Bath mats</div>
                  <div><input type="checkbox" /> Bedsheets Set & Bed Covers</div>
                  <div><input type="checkbox" /> Bottles</div>
                  <div><input type="checkbox" /> Cups</div>
                  <div><input type="checkbox" /> Cushion Covers & Fillers</div>
                  <div><input type="checkbox" /> Decorative Essentials</div>
                  <div><input type="checkbox" /> Napkins</div>
                  <div><input type="checkbox" /> Planters & Vases</div>
                  <div><input type="checkbox" /> Towels</div>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2">
                <Accordion.Header>PRICE</Accordion.Header>
                <Accordion.Body>
                  <div><input type="checkbox" /> Below ₹1000</div>
                  <div><input type="checkbox" /> ₹1000 - ₹2000</div>
                  <div><input type="checkbox" /> Above ₹2000</div>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3">
                <Accordion.Header>DISCOUNT</Accordion.Header>
                <Accordion.Body>
                  <div><input type="checkbox" /> 10% or more</div>
                  <div><input type="checkbox" /> 30% or more</div>
                  <div><input type="checkbox" /> 50% or more</div>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="4">
                <Accordion.Header>SIZE</Accordion.Header>
                <Accordion.Body>
                  <div><input type="checkbox" /> Onesize</div>
                  <div><input type="checkbox" /> King</div>
                  <div><input type="checkbox" /> Queen</div>
                  <div><input type="checkbox" /> Single</div>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="5">
                <Accordion.Header>OCCASION</Accordion.Header>
                <Accordion.Body>
                  <div><input type="checkbox" /> Casual</div>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="6">
                <Accordion.Header>MORE FILTERS</Accordion.Header>
                <Accordion.Body>
                  <div>
                    There are more than one categories. Select only one category to view more filter(s).
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>

          
          <Col md={9}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="text-muted">314 Products</h6>
            </div>

            <Row className="g-4">
              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1110434-19152392.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 1"
                  style={{ width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Printed Cotton King Flat Bedsheet Set</p>
                <p className="mb-0">
                  <span className="fw-bold">₹1104 </span>
                  <span className="text-muted text-decoration-line-through">₹1699 </span>
                  <span className="text-danger fw-semibold">35% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1127696-19716665.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 2"
                  style={{ width: "250px", height: "350px",borderRadius:"20px"}}
                />
                <p className="mt-2 fw-semibold">Pantaloons Junior</p>
                <p className="mb-1">Medium Blue Printed Water Bottle</p>
                <p className="mb-0">
                  <span className="fw-bold">₹799 </span>
                  <span className="text-muted text-decoration-line-through">₹999 </span>
                  <span className="text-danger fw-semibold">20% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1099720-18894302.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 3"
                  style={{ width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Printed Cotton King Flat Bedsheet Set</p>
                <p className="mb-0">
                  <span className="fw-bold">₹1104 </span>
                  <span className="text-muted text-decoration-line-through">₹1699 </span>
                  <span className="text-danger fw-semibold">35% OFF</span>
                </p>
              </Col>
            </Row>

            <Row className="g-4 mt-3">
              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1127693-19716647.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 4"
                  style={{ width: "250px", height: "350px",borderRadius:"20px"}}
                />
                <p className="mt-2 fw-semibold">Pantaloons Junior</p>
                <p className="mb-1">Green Printed Bottle</p>
                <p className="mb-0">
                  <span className="fw-bold">₹799 </span>
                  <span className="text-muted text-decoration-line-through">₹999 </span>
                  <span className="text-danger fw-semibold">20% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1127690-19716635.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 5"
                  style={{ width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">Pantaloons Junior</p>
                <p className="mb-1">Medium Blue Printed Bottle</p>
                <p className="mb-0">
                  <span className="fw-bold">₹745 </span>
                  <span className="text-muted text-decoration-line-through">₹999 </span>
                  <span className="text-danger fw-semibold">25% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/9/933374-11869967.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 6"
                  style={{ width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Multi-coloured Kulhad</p>
                <p className="mb-0">
                  <span className="fw-bold">₹539 </span>
                  <span className="text-muted text-decoration-line-through">₹599 </span>
                  <span className="text-danger fw-semibold">10% OFF</span>
                </p>
              </Col>
            </Row>

            <Row className="mt-4">
              <Col className='p-3'>
                <Carousel fade interval={4000}>
                  <Carousel.Item>
                    <div
                      className="d-flex flex-column justify-content-center align-items-center text-center"
                      style={{
                        height: "30vh",
                        backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20250610_Spark_Your_Imagination_HP_PLP_Top_Banner_Web_Jpg2?wid=1366&fit=wrap')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        color: "#fff",
                      }}
                    />
                  </Carousel.Item>

                  <Carousel.Item>
                    <div
                      className="d-flex flex-column justify-content-center align-items-center text-center"
                      style={{
                        height: "30vh",
                        backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20252909_Paytm_Mobikwik_Bank_HP_PLP_Top_Banner_Web_jpg?wid=1366&fit=wrap')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        color: "#fff",
                      }}
                    />
                  </Carousel.Item>

                  <Carousel.Item>
                    <div
                      className="d-flex flex-column justify-content-center align-items-center text-center"
                      style={{
                        height: "30vh",
                        backgroundImage: "url('https://s7ap1.scene7.com/is/image/adityabirlafashion/20250110_GST_All_GOFS_HP_PLP_Top_Banner_Web_Jpg?wid=1366&fit=wrap')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        color: "#fff",
                      }}
                    />
                  </Carousel.Item>
                </Carousel>
              </Col>
            </Row>
            <Row className="g-4">
              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/9/975350-12840002.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 1"
                  style={{ width: "250px", height: "350px",borderRadius:"20px"}}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Black Copper Bottle Home Dec</p>
                <p className="mb-0">
                  <span className="fw-bold">₹1079 </span>
                  <span className="text-muted text-decoration-line-through">₹1499 </span>
                  <span className="text-danger fw-semibold">28% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1099728-18894326.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 2"
                  style={{ width: "250px", height: "350px",borderRadius:"20px"}}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Green Printed Cotton Home Dec </p>
                <p className="mb-0">
                  <span className="fw-bold">₹740 </span>
                  <span className="text-muted text-decoration-line-through">₹1299 </span>
                  <span className="text-danger fw-semibold">43% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1099744-18894394.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 3"
                  style={{ width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Printed Cotton King Flat Bedsheet Set</p>
                <p className="mb-0">
                  <span className="fw-bold">₹974 </span>
                  <span className="text-muted text-decoration-line-through">₹1299 </span>
                  <span className="text-danger fw-semibold">35% OFF</span>
                </p>
              </Col>
            </Row>

            <Row className="g-4 mt-3">
              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/8/860278-10159995.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 4"
                  style={{ width: "250px", height: "350px",borderRadius:"20px"}}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Yellow Printed planet</p>
                <p className="mb-0">
                  <span className="fw-bold">₹749 </span>
                  <span className="text-muted text-decoration-line-through">₹999 </span>
                  <span className="text-danger fw-semibold">25% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/8/869558-10334604.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 5"
                  style={{width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Medium Grey Textured Cotton</p>
                <p className="mb-0">
                  <span className="fw-bold">₹629 </span>
                  <span className="text-muted text-decoration-line-through">₹699 </span>
                  <span className="text-danger fw-semibold">10% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1110448-19152448.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 6"
                  style={{width: "250px", height: "350px",borderRadius:"20px"}}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Rust Printed Cotton King </p>
                <p className="mb-0">
                  <span className="fw-bold">₹1189 </span>
                  <span className="text-muted text-decoration-line-through">₹1699</span>
                  <span className="text-danger fw-semibold">30% OFF</span>
                </p>
              </Col>
            </Row>
            <Row className="g-4">
              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1066957-16492322.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product "
                  style={{ width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Gold Solid Mtal Home Drcor</p>
                <p className="mb-0">
                  <span className="fw-bold">₹870 </span>
                  <span className="text-muted text-decoration-line-through">₹1299 </span>
                  <span className="text-danger fw-semibold">33% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1027144-14432197.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product "
                  style={{ width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Medium Grey Textured Cotton</p>
                <p className="mb-0">
                  <span className="fw-bold">₹545 </span>
                  <span className="text-muted text-decoration-line-through">₹699 </span>
                  <span className="text-danger fw-semibold">22% OFF</span>
                </p>
              </Col>
              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1099734-18894354.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product "
                  style={{ width: "250px", height: "350px",borderRadius:"20px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Multi-colored Printed Cotton</p>
                <p className="mb-0">
                  <span className="fw-bold">₹974 </span>
                  <span className="text-muted text-decoration-line-through">₹1499 </span>
                  <span className="text-danger fw-semibold">35% OFF</span>
                </p>
              </Col>
            </Row>
            <br/>
            <Row className="g-4 mt-3">
              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/9/996066-13304407.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 4"
                  style={{ width: "300px", height: "350px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Multi-colored Printed Chini Mog</p>
                <p className="mb-0">
                  <span className="fw-bold">₹374 </span>
                  <span className="text-muted text-decoration-line-through">₹399 </span>
                  <span className="text-danger fw-semibold">6% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/1/1067448-16574486.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 5"
                  style={{ width: "300px", height: "350px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Gold Aluminium Hom DEc</p>
                <p className="mb-0">
                  <span className="fw-bold">₹354 </span>
                  <span className="text-muted text-decoration-line-through">₹399 </span>
                  <span className="text-danger fw-semibold">11% OFF</span>
                </p>
              </Col>

              <Col>
                <img
                  src="https://imagescdn.pantaloons.com/img/app/product/9/933374-11869967.jpg?auto=format&w=257"
                  className="img-fluid"
                  alt="Product 6"
                  style={{ width: "300px", height: "350px" }}
                />
                <p className="mt-2 fw-semibold">LIVING SCAPES</p>
                <p className="mb-1">Multi-coloured Kulhad</p>
                <p className="mb-0">
                  <span className="fw-bold">₹539 </span>
                  <span className="text-muted text-decoration-line-through">₹599 </span>
                  <span className="text-danger fw-semibold">10% OFF</span>
                </p>
              </Col>
            </Row>
          </Col>
        </Row> 
      </div>
    </div>
  )
}

export default Homeliving
