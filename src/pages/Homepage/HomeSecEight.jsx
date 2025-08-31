import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const HomeSecEight = () => {
  return (
    <>
      <div className="HomeSecEight mt-5 pt-5">
        <Container>
          <h2>Insights</h2>
          <p>Startup and Technology News</p>
          <Row>
            <Col
              md={6}
              className="bg-white shadow-sm p-3 border rounded"
              style={{
                height: "220px",
              }}
            >
              <h3>
                <Link as={Link} to="#" className="text-black underlink">
                  TransUnion says hackers stole 4.4 million customers’ personal
                  information
                </Link>
              </h3>
              <p>
                The credit reporting giant confirmed unauthorized access to a
                third-party application storing the personal information of its
                customers....
              </p>
              <p>Published on: August 28, 2025</p>
            </Col>
            <Col
              md={6}
              className="bg-white shadow-sm p-3 border rounded"
              style={{
               height: "220px",
              }}
            >
              <h3>
                <Link as={Link} to="#" className="text-black underlink">
                  Get ready, EV owners: Here come the dongles
                </Link>
              </h3>
              <p>
                The transition from CCS to NACS will unlock thousands more fast
                chargers for many EV drivers, but they'll need to know their
                adapters to get the most out of it....
              </p>
              <p>Published on: August 28, 2025</p>
            </Col>
            <Col
              md={6}
              className="bg-white shadow-sm p-3 border rounded"
              style={{
               height: "220px",
              }}
            >
              <h3>
                <Link as={Link} to="#" className="text-black underlink">
                  More than 10 European startups became unicorns this year
                </Link>
              </h3>
              <p>
                This is a good indication of the sectors that are hot among
                investors, from biotech and defense tech to AI, AI, and AI....
              </p>
              <p>Published on: August 28, 2025</p>
            </Col>
            <Col
              md={6}
              className="bg-white shadow-sm p-3 border rounded"
              style={{
              height: "220px",
              }}
            >
              <h3>
                <Link as={Link} to="#" className="text-black underlink">
                  Maisa AI gets $25M to fix enterprise AI’s 95% failure rate
                </Link>
              </h3>
              <p>
                Maisa AI is built on the premise that enterprise automation
                requires accountable AI agents, not opaque black boxes....
              </p>
              <p>Published on: August 28, 2025</p>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomeSecEight;
