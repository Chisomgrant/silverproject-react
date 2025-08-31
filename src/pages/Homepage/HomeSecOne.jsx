import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import BlackButton from "../components/BlackButton";

const HomeSecOne = (props) => {
  return (
    <>
      <div className="HomeSecOne pt-5 mt-5">
        <Container>
          <Row>
            <Col md={6}>
              <img src={props.image} className="img-fluid" alt="" />
            </Col>
            <Col md={6} className="mt-5 pt-5">
              <p className="fs-2 fw-bold">{props.head}</p>
              <p className="w-75"> {props.text}</p>
              <BlackButton />
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomeSecOne;
