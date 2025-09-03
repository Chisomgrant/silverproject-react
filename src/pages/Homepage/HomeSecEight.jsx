import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const HomeSecEight = () => {
  const insight = [
    {
      text1: " TransUnion says hackers stole 4.4 million customers’ personal information",
      text2: " The credit reporting giant confirmed unauthorized access to a third-party application storing the personal information of its customers....",
      text3: "Published on: August 28, 2025"
    },
    {
      text1: "Get ready, EV owners: Here come the dongles",
      text2: " The transition from CCS to NACS will unlock thousands more fast chargers for many EV drivers, but they'll need to know their adapters to get the most out of it....",
      text3: "Published on: August 28, 2025"
    },
    {
      text1: " More than 10 European startups became unicorns this year",
      text2: "This is a good indication of the sectors that are hot among investors, from biotech and defense tech to AI, AI, and AI....",
      text3: "Published on: August 28, 2025"
    },
    {
      text1: "Maisa AI gets $25M to fix enterprise AI’s 95% failure rate",
      text2: " Maisa AI is built on the premise that enterprise automation requires accountable AI agents, not opaque black boxes....",
      text3: "Published on: August 28, 2025"
    }
  ];
  return (
    <>
      <div className="HomeSecEight mt-5 pt-5">
        <Container>
          <h2>Insights</h2>
          <p>Startup and Technology News</p>
          <Row className="gap-4">
            {insight.map((item, index) => (
              <Col key={item.id}
              md={5}
              className="bg-white shadow-sm p-3 border rounded"
              style={{
                height: "250px",
              }}
            >
              <h3>
                <Link as={Link} to="#" className="text-black underlink">
                  {item.text1}
                </Link>
              </h3>
              <p>
               {item.text2}
              </p>
              <p>{item.text3}</p>
            </Col>
           ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomeSecEight;
