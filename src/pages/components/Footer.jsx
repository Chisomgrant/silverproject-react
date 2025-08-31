import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import logo from "../../images/silver-logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <Container className="mt-5 pt-5">
        <Row>
          <Col md={4}>
            <div className="pb-3">
              <img src={logo} alt="" />
            </div>
            <p>
              Silvershell Integrated Consulting was founded with a clear vision:
              to drive digital transformation and foster sustainable growth
              across industries.
            </p>
          </Col>
          <Col md={4}>
            <ul className="list-unstyled">
              <li className="pb-2 fw-bold fs-5" style={{ color: "#262626" }}>
                Services
              </li>
              <li className="pb-2">
                <Link
                  as={Link}
                  to="#"
                  className=" text-decoration-none ft-list"
                >
                  IT Consulting
                </Link>
              </li>
              <li className="pb-2">
                <Link
                  as={Link}
                  to="#"
                  className=" text-decoration-none ft-list"
                >
                  Business strategy
                </Link>
              </li>
              <li className="pb-2">
                <Link
                  as={Link}
                  to="#"
                  className=" text-decoration-none ft-list"
                >
                  Engineering Operations
                </Link>
              </li>
              <li className="pb-2">
                <Link
                  as={Link}
                  to="#"
                  className=" text-decoration-none ft-list"
                >
                  Education & Training
                </Link>
              </li>
              <li className="pb-2">
                <Link
                  as={Link}
                  to="#"
                  className=" text-decoration-none ft-list"
                >
                  Financial Consulting
                </Link>
              </li>
            </ul>
          </Col>
          <Col md={4} style={{ color: "#262626" }}>
            <p className="pb-2 fw-bold fs-5">Contact Info</p>
            <div className="d-flex gap-2 mb-2">
              <div>
                <i className="bi bi-geo-alt-fill"></i>
              </div>
              <div>
                <p>
                  Suite 3-8, Brook Street Business Hub, 117 Brook Street,
                  Glasgow, G40 3AP.
                </p>
              </div>
            </div>
            <div className="d-flex gap-2 mb-2">
              <div>
                <i className="bi bi-telephone-fill"></i>
              </div>
              <div>
                <p>+44 1413 539308</p>
              </div>
            </div>
            <div className="d-flex gap-2 mb-2">
              <div>
                <i className="bi bi-whatsapp"></i>
              </div>
              <div>
                <p>
                  <Link
                    as={Link}
                    to="#"
                    className="wp"
                    style={{ color: "#262626" }}
                  >
                    +44 7729 324316 (WhatsApp)
                  </Link>
                </p>
              </div>
            </div>
            <div className="d-flex gap-2 mb-2">
              <div>
                <i className="bi bi-envelope"></i>
              </div>
              <div>
                <p>info@silvershellconsult.com</p>
              </div>
            </div>
          </Col>
        </Row>
        <div className="u-ft pt-4" style={{borderTop: "1px solid #ff6600"}}>
          <Row>
            <Col md={3}>
              <span><Link as={Link} to="#"><i className="bi bi-twitter-x icons"></i></Link></span>
              <span><Link as={Link} to="#"><i className="bi bi-instagram icons mx-2 px-2" style={{borderLeft: "1px solid grey", borderRight: "1px solid grey"}}></i></Link></span>
              <span><Link as={Link} to="#"><i className="bi bi-linkedin icons"></i></Link></span>
            </Col>
            <Col md={5}>
              <p><i className="bi bi-c-circle"></i> 2025 Silvershell Integrated Consulting. All Rights Reserved.</p>
            </Col>
            <Col md={4}>
              <p>Privacy Policy | Terms & Conditions</p>
            </Col>
          </Row>
        </div>
      </Container>
    </>
  );
};

export default Footer;
