import React from "react";
import { Container, Button, Row, Col } from "react-bootstrap";
import "../../App.css";
import BlackButton from "../components/BlackButton";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  const learnMore = () => {
    navigate("#");
  }
  return (
    <>
      <div className="home-banner text-white pt-5">
        <Container className="pt-5">
          <Row>
            <Col md={6}>
              <p
                style={{
                  fontSize: "20px",
                  fontWeight: "900",
                }}
              >
                Welcome to
              </p>
              <h2
                style={{
                  fontSize: "50px",
                  fontWeight: "900",
                }}
              >
                Silvershell Integrated Consulting
              </h2>
              <p
                style={{
                  fontSize: "16px",
                }}
              >
                We specialise in driving digital transformation, technology
                innovation, and sustainable business growth.
              </p>
              <BlackButton onclick = {learnMore} />
            </Col>
          </Row>
        </Container>
      </div>
      <div className="u-bn py-5" style={{backgroundColor: "whitesmoke"}}>
        <Container>
          <Row>
            <Col md={6}>
              <h3 className="fs-3 fw-bold w-75">
                Get a quick overview of our services
              </h3>
            </Col>
            <Col md={6}>
             <p className="fs-6"> We offer tailored solutions designed to address your specific
              business needs. Our expertise ensures strategies that drive
              success and deliver measurable results.</p>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Hero;
