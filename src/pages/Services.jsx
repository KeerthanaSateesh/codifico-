import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaCode, FaLaptopCode, FaUserGraduate } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Footer from "../components/Footer";
import "./Services.css";

const services = [
  {
    title: "Custom Software Development",
    desc: "Design and build scalable .NET, Web API solutions.",
    icon: <FaCode />
  },
  {
    title: "Frontend Engineering",
    desc: "Modern UI with React, Bootstrap and responsive design.",
    icon: <FaLaptopCode />
  },
  {
    title: "Internships",
    desc: "Short & long term internships with real-time projects.",
    icon: <FaUserGraduate />
  }
];

const Services = () => {
  useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true
  });
}, []);
  return (
    <>
    <div className="services-section">
      <h2 className="services-title">Our Services</h2>
      <p className="services-subtitle">
        We provide a wide range of technology and training solutions designed to accelerate your growth.
      </p>
      <Container>
      <Row className="align-items-stretch">
          {services.map((service, index) => (
          <Col xs={12} sm={6} md={4} key={index} className="mb-4">
       <div>
          <Card className="service-card" data-aos="zoom-in"data-aos-delay={index * 100}>
            <Card.Body className="service-card-body">
              <div className="service-icon">{service.icon}</div>
              <Card.Title>{service.title}</Card.Title>
              <Card.Text>{service.desc}</Card.Text>
            </Card.Body>
          </Card>
        </div>
    </Col>
  ))}
</Row>
      </Container>
    </div>
    <div><Footer/></div>
    </>
  );
};

export default Services;