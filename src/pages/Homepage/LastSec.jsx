import React from "react";
import { Container } from "react-bootstrap";

const LastSec = () => {
  return (
    <>
      <div
        className="mt-5 py-5"
        style={{
          backgroundColor: "#262626",
          margin: "30px 0 0 0",
        }}
      >
        <Container className="text-white text-center">
          <h3 className="fw-bold pb-3" style={{ fontSize: "32px" }}>
            Struggling to Unlock Your Business’s Full Potential?
          </h3>
          <p className="pb-3">
            We provide the professional resources and services you require,
            allowing you to concentrate on delivering value.
          </p>
          <button
            className="borderbtn"
            style={{
              fontSize: "18px",
              fontWeight: "500",
              borderRadius: "5px",
              outline: "none",
                padding: "10px 30px",
              backgroundColor: "transparent"
            }}
          >
            Get in Touch
          </button>
        </Container>
      </div>
    </>
  );
};

export default LastSec;
