import React from "react";
import { Container } from "react-bootstrap";
import OrangeButton from "./OrangeButton";

const AboveFooter = (props) => {
  return (
    <>
      <div
        className="AboveFooter mt-5 py-5"
        style={{
          backgroundColor: "#262626",
          margin: "30px 0 0 0",
          padding: "0 270px",
        }}
      >
        <Container className="text-white text-center">
          <h3 className="fw-bold pb-3" style={{ fontSize: "32px" }}>
            {props.head}
          </h3>
          <p className="pb-3">{props.text}</p>
          <OrangeButton text={props.txt}/>
        </Container>
      </div>
    </>
  );
};

export default AboveFooter;
