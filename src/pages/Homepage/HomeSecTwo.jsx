import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import image from '../../images/silver-it2.png'
import BlackButton from "../components/BlackButton";

const HomeSecTwo = () => {
  return (
    <>
      <div className="HomeSecTwo pt-5 mt-5">
        <Container>
          <Row>
            <Col md={6} className="mt-5 pt-5">
              <p className="fs-2 fw-bold">Business Strategy</p>
              <p className="w-75">
                We partner with your organisation to drive strategic excellence
                and foster sustainable growth. Our team of experts helps you
                craft robust strategic plans, optimise business models, and
                enhance decision-making processes to ensure long-term success.
              </p>
              <BlackButton />
            </Col>
            <Col md={6}>
              <img src={image} className="img-fluid" alt="" />
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomeSecTwo;
