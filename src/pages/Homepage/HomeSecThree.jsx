import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import OrangeButton from "../components/OrangeButton";
import image from "../../images/silver-1woman.png";

const HomeSecThree = () => {
  return (
    <>
          <div className="HomeSecThree mt-5 py-5" style={{
          backgroundColor: "whitesmoke"
      }}>
        <Container>
          <Row>
            <Col md={8} className="mt-5 pt-5">
              <p className="fs-3 fw-bold">
                Endorsed by Universities. <br />
                Recognized by Global Industries. <br />
                Universally Acclaimed.
              </p>
              <p>
                Advance your career with qualifications recognized worldwide and
                approved by industry leaders. Develop the mindset, skills, and
                confidence that elevate professionals' value.
              </p>
              <OrangeButton text= "Start Now" />
            </Col>
            <Col md={4}>
              <img src={image} className="img-fluid" alt="" />
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomeSecThree;
