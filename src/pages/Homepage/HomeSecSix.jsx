import React from "react";
import { Col, Container, Row } from "react-bootstrap";

const HomeSecSix = () => {
  return (
    <>
      <div className="HomeSecSix" style={{backgroundColor: "whitesmoke", margin: "70px 0 0 0"}}>
        <Container>
          <Row>
            <Col md={6}>
              <h3 className="fs-3 fw-bold w-75 py-5">
                What people are saying about us
              </h3>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomeSecSix;
