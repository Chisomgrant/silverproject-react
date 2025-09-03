import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import image from "../../images/silver-2woman.png";

const HomeSecFive = () => {
  return (
    <>
      <Container
        className="rounded-5"
        style={{
          backgroundColor: "#262626",
          color: "white",
          marginTop: "100px",
        }}
      >
        <Row>
          <Col md={6} className="p-5">
            <h3 className="pb-3">
              Why Choose Silvershell Integrated Consulting?
            </h3>
            <div>
              <div className="d-flex align-items-center gap-2">
                <i
                  className="bi bi-circle-fill"
                  style={{ color: "#ff6600", fontSize: "10px" }}
                ></i>
                <h5 className="" style={{ color: "#ff6600" }}>
                  Collaborative Approach
                </h5>
              </div>
              <p>
                We work closely with you to ensure our solutions align with your
                goals and culture.
              </p>
            </div>
            <div>
              <div className="d-flex align-items-center gap-2">
                <i
                  className="bi bi-circle-fill"
                  style={{ color: "#ff6600", fontSize: "10px" }}
                ></i>
                <h5 className="" style={{ color: "#ff6600" }}>
                  Tailored Strategies
                </h5>
              </div>
              <p>
                Each solution is custom-built to meet your unique requirements.
              </p>
            </div>
            <div>
              <div className="d-flex align-items-center gap-2">
                <i
                  className="bi bi-circle-fill"
                  style={{ color: "#ff6600", fontSize: "10px" }}
                ></i>
                <h5 className="" style={{ color: "#ff6600" }}>
                  End-to-End Support
                </h5>
              </div>
              <p>
                From consultation to implementation, we provide comprehensive
                support throughout the process.
              </p>
            </div>
          </Col>
          <Col md={6} className="p-0">
            <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
              <img
                src={image}
                alt=""
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default HomeSecFive;
