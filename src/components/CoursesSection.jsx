import { Container, Row, Col, Card } from "react-bootstrap";
import { FaCode, FaServer, FaLayerGroup, FaMobileAlt, FaChartBar } from "react-icons/fa";
import "./Courses.css";

const courses = [
  {
    icon: <FaCode />,
    title: "Frontend Development",
    desc: "Modern frontend with HTML, CSS, JavaScript and React.",
  },
  {
    icon: <FaServer />,
    title: "Backend Development",
    desc: "Backend development with PHP and .NET technologies.",
  },
  {
    icon: <FaLayerGroup />,
    title: "Full Stack Development",
    desc: "Complete full stack development with real-world projects.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Mobile App Development",
    desc: "Build mobile apps using .NET MAUI framework.",
  },
  {
    icon: <FaChartBar />,
    title: "Computerised Tally",
    desc: "Learn accounting and Tally with practical knowledge.",
  },
];

const CoursesSection = () => (
  <Container className="courses-section">
    <h2 className="section-title">Our Courses</h2>

    <Row>
      {courses.map((course, index) => (
        <Col md={4} sm={6} key={index} className="mb-4">
          <Card className="course-card">
            <Card.Body>
             <div className="icon">{course.icon}</div>
                 <Card.Title>{course.title}</Card.Title>
                  <Card.Text>{course.desc}</Card.Text>

                  <button className="card-btn">Learn More</button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </Container>
);

export default CoursesSection;