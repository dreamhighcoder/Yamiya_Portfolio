import React from 'react';
import { Navbar, Nav, Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// project-imports
import avatar from 'assets/images/portfolio/avatar.jpg';
import heroBg from 'assets/images/portfolio/background.jpg';

const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <style>{`
        .portfolio-container {
          background: #fff;
          min-height: 100vh;
          font-family: 'Open Sans', sans-serif;
        }

        /* Header Styles */
        .portfolio-header {
          padding: 20px 0;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #f1f1f1;
        }

        .nav-link {
          color: #3f4d67 !important;
          font-weight: 500;
          margin: 0 15px;
          transition: color 0.3s ease;
        }

        .nav-link:hover {
          color: #1dc4e9 !important;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          height: calc(100vh - 80px);
          overflow: hidden;
          display: flex;
          align-items: center;
          background: url(${heroBg}) no-repeat center center;
          background-size: cover;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.1);
          z-index: 0;
        }

        .hero-split {
          position: absolute;
          top: 0;
          right: 0;
          width: 50%;
          height: 100%;
          background: #f4f7fa;
          clip-path: polygon(20% 0, 100% 0, 100% 100%, 0% 100%);
          z-index: 1;
          overflow: hidden;
        }

        .bg-animation {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .bubble {
          position: absolute;
          border-radius: 50%;
          animation: float 15s infinite ease-in-out;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-50px) translateX(20px); }
          50% { transform: translateY(-20px) translateX(-30px); }
          75% { transform: translateY(-70px) translateX(10px); }
        }

        .hero-content {
          position: relative;
          z-index: 2;
          padding-left: 50px;
          animation: fadeInUp 1s ease-out;
        }

        .hero-image-container {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
          align-items: center;
          padding-left: 100px;
          animation: fadeInRight 1s ease-out;
        }

        .hero-image {
          width: 350px;
          height: 350px;
          border-radius: 50%;
          border: 15px solid #fff;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          object-fit: cover;
        }

        .hero-name {
          font-size: 4rem;
          font-weight: 800;
          color: #fff;
          margin-bottom: 10px;
        }

        .hero-role {
          font-size: 1.5rem;
          color: #1dc4e9;
          font-weight: 600;
          margin-bottom: 30px;
        }

        /* Animations */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (max-width: 991px) {
          .hero-split {
            display: none;
          }
          .hero-section {
            flex-direction: column;
            text-align: center;
            height: auto;
            padding: 50px 0;
          }
          .hero-content {
            padding-left: 0;
            margin-bottom: 50px;
          }
          .hero-image-container {
            padding-left: 0;
          }
          .hero-name {
            font-size: 3rem;
          }
        }
      `}</style>

      {/* Header */}
      <Navbar expand="lg" sticky="top" className="portfolio-header">
        <Container>
          <Navbar.Brand as={Link} to="/portfolio" className="fw-bold fs-3 text-primary">
            PORTFOLIO
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#service">Service</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#reviews">Reviews</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-split">
          <div className="bg-animation">
            <div
              className="bubble"
              style={{
                width: '100px',
                height: '100px',
                top: '10%',
                left: '30%',
                animationDelay: '0s',
                background: 'linear-gradient(135deg, rgba(29, 196, 233, 0.2) 0%, rgba(140, 158, 255, 0.2) 100%)'
              }}
            ></div>
            <div
              className="bubble"
              style={{
                width: '150px',
                height: '150px',
                top: '50%',
                left: '60%',
                animationDelay: '2s',
                background: 'linear-gradient(135deg, rgba(163, 137, 212, 0.2) 0%, rgba(29, 196, 233, 0.2) 100%)'
              }}
            ></div>
            <div
              className="bubble"
              style={{
                width: '80px',
                height: '80px',
                top: '80%',
                left: '20%',
                animationDelay: '4s',
                background: 'linear-gradient(135deg, rgba(29, 233, 182, 0.2) 0%, rgba(29, 196, 233, 0.2) 100%)'
              }}
            ></div>
            <div
              className="bubble"
              style={{
                width: '120px',
                height: '120px',
                top: '30%',
                left: '70%',
                animationDelay: '1s',
                background: 'linear-gradient(135deg, rgba(255, 140, 158, 0.2) 0%, rgba(163, 137, 212, 0.2) 100%)'
              }}
            ></div>
          </div>
        </div>
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="hero-content">
                <h1 className="hero-name">Hello, I am Danylo Khrystych</h1>
                <p className="hero-role">Full Stack Engineer</p>
                <div className="d-flex gap-3">
                  <Button variant="primary" size="lg" className="rounded-pill px-4">
                    About Me
                  </Button>
                </div>
              </div>
            </Col>
            <Col lg={6} className="hero-image-container">
              <img src={avatar} alt="Portfolio Avatar" className="hero-image" />
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Portfolio;
