import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Carousel from "react-bootstrap/Carousel";

const Hero = () => {
  return (
    
    <section className="hero-section pt-0 pt-md-5">
      <div className="hero-overlay"></div>

      <Container className="hero-content">
        <Row className="align-items-center d-flex flex-column flex-md-row">
          
          <Col xs={12} md={6} className="hero-right order-1 order-md-2 mb-4 mb-md-0">
            <Carousel fade controls={false} indicators={false} interval={3000}>
              <Carousel.Item>
                <img
                  src="/hassan.jpg"
                  alt="Owner"
                  className="hero-image d-block w-100 rounded shadow-lg"
                />
              </Carousel.Item>

              <Carousel.Item>
                <img
                  src="/t2.jpg"
                  alt="Collaboration with Turkish vendors"
                  className="hero-image d-block w-100 rounded shadow-lg"
                />
              </Carousel.Item>

              <Carousel.Item>
                <img
                  src="/Solar system.jpg"
                  alt="Solar Plates"
                  className="hero-image d-block w-100 rounded shadow-lg"
                />
              </Carousel.Item>

              <Carousel.Item>
                <img
                  src="/h2.jpg"
                  alt="Water Pumps"
                  className="hero-image d-block w-100 rounded shadow-lg"
                />
              </Carousel.Item>
            </Carousel>
          </Col>

          {/* Text Content Column */}
          <Col xs={12} md={6} className="hero-left text-start order-2 order-md-1">
            <h1 className="hero-title fw-bold">
              <span style={{ color: '#0b4a99' }}>Water Pumps</span>{" "}
              <span style={{ color: '#71ca28' }}>in Pakistan</span>
            </h1>
            
            <h2 className="text-black h5 mt-2"> 
              Leading Water Pumping & Engineering Solutions 
            </h2>

            <p className="hero-description text-black">
               <a href="https://share.google/4Frxw3bIJFKafJh36" className="fw-semibold text-decoration-none"
                style={{ color: '#000000' }}> Asian Pumps </a> delivers high-quality submersible pumps, centrifugal pumps, turbine pumps and solar water pumping systems across Pakistan since 1974. We serve industrial, commercial, agricultural and residential customers with reliable pumps at the best prices.
            </p>

            <div className="hero-tags text-black">
              <span>Industrial Pumps</span>
              <span>Irrigation Systems</span>
              <span>Water Engineering</span>
              <span>Residential Solutions</span>
              <span>Centrifugal Pumps</span>
              <span>Turbine Pumps</span>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default Hero;