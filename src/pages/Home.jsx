import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaRocket, FaBriefcase } from "react-icons/fa";
import CoursesSection from "../components/CoursesSection";
import Footer from "../components/Footer";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();
  return (
    <>
    <div className="Container hero-section">
      <Row className="align-items-center hero-main">

        {/* LEFT SIDE */}
        <Col md={6} className="hero-text">
          <h1>
            Launch your career with real-world{" "}
            <span className="highlight">
              Frontend and Backend
            </span>{" "}
            experience.
          </h1>

          <p>
            We offer short-term and long-term internships, hands-on training, and consulting to help teams deliver production-quality software faster 🚀
          </p>
          <div className="hero-buttons">
              <Button variant="warning" className="custom-expbtn" onClick={()=>{navigate("/Apply")}}>
                <FaRocket className="btn-icon" />Explore Internships
              </Button>

          <Button
            variant="outline-dark"
            className="custom-ourbtn"
            onClick={() => navigate("/services")}
          >
          <FaBriefcase className="btn-icon" />Our Services
          </Button>
            </div>
        </Col>

        {/* RIGHT SIDE */}
        <Col md={6} className="hero-card">
          <Card className="shadow-lg">
            <Card.Body className="cardsty">
              <Card.Title>🚀 Courses</Card.Title>
              <Card.Text>
                <li>Industry-aligned curriculum with real projects.</li>
                <li>APSCHE-ready internship structure & documentation.</li>
                <li>Provide Real-World projects to the Graduates</li>
                React, JavaScript, Node.js, and more with real-time projects.
              </Card.Text>
              
            </Card.Body>
          </Card>
        </Col>

      </Row>
      <Row>
        <Container>
          <CoursesSection/>
        </Container>
      </Row>
     
    </div>
    <Row><Footer/></Row>
    </>
  );
};

export default Home;



 