import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import image1 from "../../images/t1.png";
import image2 from "../../images/t2.png";
import image3 from "../../images/t3.png";

const HomeSecSeven = () => {
  const highRank = [
    {
      image: image1,
      text1:
        "From the initial consultation to implementation. Silvershell Consulting exceeded our expectations. Their expertise and professionalism made a significant impact on our business",
      text2: "Rohan Malhotra",
      text3: "HR, Lotus Edge Solutions",
    },
    {
      image: image2,
      text1:
        "Silvershell Consulting's insights and stategies were exactly what our company needed to navigate a challenging market. Their team was a pleasure to work with.",
      text2: "Adam Khan",
      text3: "HR, Sunrise Global Enterprises",
    },
    {
      image: image3,
      text1:
        "The level of support and guidance we received from silverShell Consulting was outstanding. They truly care about their clients and their success.",
      text2: "Jasmine Carte",
      text3: "Manager, Pacific Horizon Innovation",
    },
  ];

  return (
    <>
      <div className="HomeSecSeven">
        <Container className="mt-5 pt-5">
          <Row>
            {highRank.map((item, index) => (
                <Col key={item.id} md={4} className="shadow-lg mx-2 bg-white p-3" style={{
                    height: "320px",
                    width: "350px"
              }}>
                <div className="rank-img">
                  <img src={item.image} alt="" style={{position: "relative", bottom: "40px"}}/>
                </div>
                <p>{item.text1}</p>
                <p> {item.text2}</p>
                    <p style={{
                        color: index === 0 ? "#ff6600" : index === 1 ? "blue" : "red"
                    }}>{item.text3}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default HomeSecSeven;
