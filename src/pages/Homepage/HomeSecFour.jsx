import React from "react";
import { Col, Container, Row } from "react-bootstrap";

const HomeSecFour = () => {
  return (
    <>
      <div className="HomeSecFour mt-5 pt-5">
        <Container>
          <Row>
            <Col md={6} className="mt-5 pt-5">
              <p className="fs-2 fw-bold">Our Statistics</p>
              <p
                className="w-75"
                style={{
                  fontSize: "18px",
                  color: "#ff6600",
                }}
              >
                We take pride at how we continue to get appreciation messages
                and referrals from individuals who have had contact with us.
              </p>
              <p className="w-75">
                Considering the level of expertise and experience with which we
                operate, it is no surprise that our statistics have gathered so
                much momentum within the short period we started.
              </p>
            </Col>
            <Col md={6}>
              <Row className="gap-4">
                <Col
                  md={6}
                  className="stat-bx1 text-center"
                  style={{
                    height: "200px",
                    borderRadius: "10px",
                    padding: "45px",
                    width: "250px",
                  }}
                >
                  <p
                    className="orange-txt fw-bold"
                    style={{ fontSize: "50px" }}
                  >
                    98%
                  </p>
                  <p>Client Satisfaction Rate</p>
                </Col>
                <Col
                  md={6}
                  className="stat-bx2 text-center"
                  style={{
                    height: "200px",
                    borderRadius: "10px",
                    padding: "45px",
                    width: "250px",
                  }}
                >
                  <p className=" fw-bold" style={{ fontSize: "50px" }}>
                    20+
                  </p>
                  <p className="white-txt">Industries Served</p>
                </Col>
                <Col
                  md={6}
                  className="stat-bx2 text-center"
                  style={{
                    height: "200px",
                    borderRadius: "10px",
                    padding: "45px",
                    width: "250px",
                  }}
                >
                  <p className=" fw-bold" style={{ fontSize: "50px" }}>
                    50+
                  </p>
                  <p className="white-txt">Successful Projects Delivered</p>
                </Col>
                <Col
                  md={6}
                  className="stat-bx1 text-center"
                  style={{
                    height: "200px",
                    borderRadius: "10px",
                    padding: "45px",
                    width: "250px",
                  }}
                >
                  <p
                    className="orange-txt fw-bold"
                    style={{ fontSize: "50px" }}
                  >
                    98%
                  </p>
                  <p>Client Satisfaction Rate</p>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomeSecFour;
