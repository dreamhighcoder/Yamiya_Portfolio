import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Row, Col, Button, ProgressBar, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// project-imports
import avatar from 'assets/images/portfolio/avatar.jpg';
import introVideo from 'assets/video/intro.mp4';
import aboutBanner from 'assets/images/portfolio/hero-banner.JPG';
import workHistoryBg from 'assets/images/portfolio/work_history.jpg';
import meImage from 'assets/images/portfolio/me.png';
import me1 from 'assets/images/portfolio/me_1.jpg';
import petelect from 'assets/images/portfolio/petelect.jpg';
import cosmetic from 'assets/images/portfolio/cosmetic.jpg';
import cocoa from 'assets/images/portfolio/cocoa.jpg';
import onyx from 'assets/images/portfolio/onyx.png';
import passline from 'assets/images/portfolio/passline.jpg';
import finance from 'assets/images/portfolio/finance.jpg';
import workBack from 'assets/images/portfolio/work_back.jpg';
import shopify from 'assets/images/portfolio/shopify.gif';
import dashboard from 'assets/images/portfolio/dashboard.gif';
import payment from 'assets/images/portfolio/payment.jpg';
import realEstate from 'assets/images/portfolio/real-estate.gif';
import xyser from 'assets/images/portfolio/xyser.jpg';
import workGif from 'assets/images/portfolio/work.gif';
import mexicowBrand from 'assets/images/portfolio/mexicow_brand.jpg';
import hkCompany from 'assets/images/portfolio/hk_company.jpg';
import thankYouImg from 'assets/images/portfolio/thankyou.jpg';

// Styles
import 'assets/css/portfolio.css';

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const endValue = parseInt(end);
    const totalFrames = Math.round(duration / 16);
    const increment = endValue / totalFrames;
    let currentFrame = 0;

    const timer = setInterval(() => {
      currentFrame++;
      start += increment;
      if (currentFrame >= totalFrames) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return <span ref={elementRef}>{count}</span>;
};

const Portfolio = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState([]);
  const [smoke, setSmoke] = useState([]);

  const flowers = React.useMemo(() => {
    return [...Array(30)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      fontSize: `${16 + Math.random() * 20}px`,
      delay: `${Math.random() * 10}s`,
      duration: `${4 + Math.random() * 6}s`,
      emoji: ['🌸', '🌼', '🌻', '🌺', '🌹'][Math.floor(Math.random() * 5)]
    }));
  }, []);

  useEffect(() => {
    let smokeCounter = 0;
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      // Spawn smoke every few pixels
      smokeCounter++;
      if (smokeCounter % 5 === 0) {
        const newSmoke = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
          driftX: (Math.random() - 0.5) * 100 + 'px',
          driftY: (Math.random() - 1) * 100 + 'px'
        };
        setSmoke((prev) => [...prev.slice(-20), newSmoke]); // Keep last 20 particles
        setTimeout(() => {
          setSmoke((prev) => prev.filter((s) => s.id !== newSmoke.id));
        }, 2000);
      }
    };

    const handleClick = (e) => {
      const clickId = Date.now();
      const newRipples = [1, 2].map((ring) => ({
        id: `${clickId}-${ring}`,
        x: e.clientX,
        y: e.clientY,
        ring
      }));

      setRipples((prev) => [...prev, ...newRipples]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => !r.id.toString().startsWith(clickId)));
      }, 1600);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);

    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  const projects = [
    {
      title: 'Japanese pet product sales site (Japan)',
      image: petelect,
      link: 'https://petelect.jp',
      countryCode: 'jp',
      description:
        'A specialized e-commerce platform for pet supplies in Japan, featuring a clean layout and seamless shopping experience with integrated payment solutions.'
    },
    {
      title: 'Headless Sofapie, cosmetics sales mall (Japan)',
      image: cosmetic,
      link: 'https://h-jp.fujifilm.com',
      countryCode: 'jp',
      description:
        'A modern headless commerce solution for high-end cosmetics in Japan, built for performance and superior UX using cutting-edge frontend technologies.'
    },
    {
      title: 'Cocoa and Chocolate Quality Contest (Colombia)',
      image: cocoa,
      link: 'https://cocoa-chocolate-contest-system.netlify.app',
      countryCode: 'co',
      description:
        'A robust management and scoring system for international cocoa quality competitions in Colombia, facilitating fair and transparent judging processes.'
    },
    {
      title: 'Electronics dropshipping site (Brazil)',
      image: onyx,
      link: 'https://onyxofertas.store',
      countryCode: 'br',
      description:
        'A high-converting dropshipping store for electronics in Brazil, optimized for local payment methods and mobile users to maximize sales and engagement.'
    },
    {
      title: 'WordPress, ticketing (Argentina)',
      image: passline,
      link: 'https://passline.com.ar',
      countryCode: 'ar',
      description:
        'A comprehensive event ticketing and management system for major events in Argentina, designed to handle high-traffic sales and real-time validation.'
    },
    {
      title: 'Financial Analytics Dashboard (United States)',
      image: finance,
      link: 'https://smarty-chart.netlify.app',
      countryCode: 'us',
      description:
        'An interactive dashboard for real-time financial tracking and data visualization for US-based markets, providing deep insights through advanced charting.'
    },
    {
      title: 'Women Clothes Store (Mexico)',
      image: mexicowBrand,
      link: 'https://www.bellabarnett.com',
      countryCode: 'mx',
      description:
        'A high-fashion e-commerce destination for women’s apparel in Mexico, featuring a sophisticated shopping interface and optimized conversion funnel.'
    },
    {
      title: 'Solistra - Stronger Together (Hong Kong)',
      image: hkCompany,
      link: 'https://www.solistra.tech',
      countryCode: 'hk',
      description:
        'Building lasting partnerships for international development success. A professional corporate platform designed to showcase strategic global collaborations.'
    }
  ];

  const reviews = [
    {
      name: 'Ricardo Silva',
      nationality: 'Brazil',
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Excellent professional! Danylo was extremely patient and helpful throughout the entire process, especially when we had to make changes to the product list. He delivered everything on time, with high quality, and demonstrated great technical knowledge of Shopify and DSers.'
    },
    {
      name: 'Martina González',
      nationality: 'Argentina',
      countryCode: 'ar',
      rating: 5.0,
      feedback:
        'Danylo estuvo siempre a disposición, súper atento y proactivo durante todo el proceso. Un trabajo estimado para 7 dias lo entregó en solo 2, con una calidad impecable y manteniendo una comunicación constante. Realmente destacó por su profesionalismo y compromiso.'
    },
    {
      name: 'Alejandro Morales',
      nationality: 'Mexico',
      countryCode: 'mx',
      rating: 5.0,
      feedback:
        'Danylo es un experto total. Nos ayudó a migrar nuestro sistema de ventas sin ninguna interrupción. Su atención al detalle y capacidad técnica son sobresalientes. Muy profesional en todo momento.'
    },
    {
      name: 'Carlos Mendez',
      nationality: 'Colombia',
      countryCode: 'co',
      rating: 5.0,
      feedback:
        'Gracias por tu compromiso, logramos concretar un proyecto retador con alta complejidad de forma satisfactoria. Su capacidad para resolver problemas técnicos difíciles fue clave para nuestro éxito.'
    },
    {
      name: 'Gustavo Oliveira',
      nationality: 'Brazil',
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Incrível! Danylo ajudou a escalar nossa operação de e-commerce com automações personalizadas. O retorno sobre o investimento foi imediato. Recomendo fortemente para qualquer projeto complexo.'
    },
    {
      name: 'Valentina Rossi',
      nationality: 'Uruguay',
      countryCode: 'uy',
      rating: 5.0,
      feedback:
        'Trabajar con Danylo ha sido una experiencia excelente. Finalizó la fase del proyecto con gran eficiencia y dedicación. Es una persona muy amable, comprensiva y siempre dispuesta a guiarte en cada paso. Su enfoque resolutivo es inigualable.'
    },
    {
      name: 'Sebastián Tapia',
      nationality: 'Chile',
      countryCode: 'cl',
      rating: 5.0,
      feedback:
        'Danylo superó todas nuestras expectativas. Resolvió una integración de API compleja en tiempo récord. Altamente recomendado por su liderazgo técnico y honestidad en todo el proceso.'
    },
    {
      name: 'Javier López',
      nationality: 'Spain',
      countryCode: 'es',
      rating: 5.0,
      feedback:
        'Un profesional de primer nivel. Su capacidad para gestionar equipos y entregar resultados bajo presión es increíble. Implementó soluciones escalables que mejoraron drásticamente nuestro rendimiento.'
    },
    {
      name: 'Sofia Domínguez',
      nationality: 'Brazil',
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Excelente experiencia. Danylo entendió perfectamente nuestras necesidades y entregó un producto final robusto y escalable. La comunicación fue fluida y siempre estuvo disponible para resolver dudas.'
    },
    {
      name: 'Ana Pereira',
      nationality: 'Portugal',
      countryCode: 'pt',
      rating: 5.0,
      feedback:
        'Excelente comunicação e entrega técnica. O Danylo entende profundamente as necessidades do negócio e traduz em código impecável. É raro encontrar alguém com tanta visão estratégica e técnica ao mesmo tempo.'
    },
    {
      name: 'Michael Brown',
      nationality: 'United States',
      countryCode: 'us',
      rating: 5.0,
      feedback:
        'Danylo is my go-to developer for complex builds. Fast, reliable, and always suggests better ways to implement features. He transformed our checkout flow and increased conversions by 25%.'
    },
    {
      name: 'Elena Ruiz',
      nationality: 'Mexico',
      countryCode: 'mx',
      rating: 5.0,
      feedback:
        'El mejor desarrollador con el que he trabajado. Entrega rápida, soporte constante y un código muy limpio. Siempre está dispuesto a ayudar y encontrar la mejor solución para el cliente.'
    },
    {
      name: 'Fernanda Santos',
      nationality: 'Brazil',
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Profissionalismo impecável. Danylo não apenas desenvolveu o site, mas também nos orientou sobre as melhores práticas de SEO e conversão no mercado brasileiro. Muito satisfeito com o resultado.'
    },
    {
      name: 'Marcos Lima',
      nationality: 'Brazil',
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Entrega extremamente rápida e de alta qualidade. Danylo resolveu problemas que otros desenvolvedores não conseguiram. Sua expertise em Shopify é evidente. Com certeza trabalharemos juntos novamente.'
    },
    {
      name: 'Roberto Valdés',
      nationality: 'Mexico',
      countryCode: 'mx',
      rating: 5.0,
      feedback:
        'Gran desarrollador y estratega técnico. Gracias a Danylo logramos automatizar procesos internos que nos ahorran horas de trabajo manual cada día. Un socio tecnológico invaluable para nuestro negocio.'
    }
  ];

  return (
    <div 
      className="portfolio-container"
      style={{
        '--work-history-bg': `url(${workHistoryBg})`,
        '--work-back-bg': `url(${workBack})`
      }}
    >
      {/* Cursor Follower */}
      <div className="cursor-follower">
        {smoke.map((s) => (
          <div
            key={s.id}
            className="smoke-particle"
            style={{
              left: s.x - 20,
              top: s.y - 20,
              '--drift-x': s.driftX,
              '--drift-y': s.driftY
            }}
          />
        ))}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="swirl-petal"
            style={{
              left: mousePos.x,
              top: mousePos.y,
              backgroundColor: ['#1dc4e9', '#a389d4', '#f4ab55', '#00d2aa', '#0088ff', '#ff5252'][i],
              '--rotation': `${i * 60}deg`
            }}
          />
        ))}
      </div>

      {/* Click Ripples */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className={`ripple ripple-ring-${ripple.ring}`}
          style={{
            left: ripple.x,
            top: ripple.y
          }}
        />
      ))}

      {/* Header */}
      <Navbar variant="dark" expand="lg" sticky="top" className="portfolio-header">
        <Container>
          <Navbar.Brand as={Link} to="/portfolio">
            <img src={me1} alt="Me" className="header-avatar" />
            PORTFOLIO
            <img src={workGif} alt="Work" className="header-gif" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#about">About</Nav.Link>
              <Nav.Link href="#work-history">Work History</Nav.Link>
              <Nav.Link href="#experience">Experience</Nav.Link>
              <Nav.Link href="#projects">Projects</Nav.Link>
              <Nav.Link href="#reviews">Reviews</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section className="hero-section">
        <video autoPlay muted loop playsInline preload="auto" className="hero-video">
          <source src={introVideo} type="video/mp4" />
        </video>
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

      {/* About Section */}
      <section id="about" className="about-section">
        <Container>
          <Row>
            <Col lg={7} className="reveal-left">
              <div className="about-content">
                <img src={aboutBanner} alt="Who am I?" className="about-banner-img reveal" />
                <h2 className="section-title reveal">Who am I?</h2>
                <h3 className="sub-heading reveal">I&apos;m Danylo, a Full Stack Engineer & Team Leader</h3>
                <div className="description-text reveal">
                  <p>
                    I am Danylo, a Senior Full Stack Developer and Technical Lead based in Japan with over 7 years of professional
                    experience delivering scalable, production-grade digital solutions for global clients.
                  </p>
                  <p>
                    I work not only as an individual engineer but as the lead of a small, highly specialized development team, including
                    project managers, designers, AI specialists, front-end and back-end developers, mobile engineers, and e-commerce
                    experts. This structure allows me to deliver end-to-end solutions with enterprise-level quality, clear communication,
                    and predictable execution.
                  </p>
                  <p>
                    My focus is long-term partnerships rather than short-term, one-off tasks. I collaborate closely with clients as a
                    technology partner, aligning technical decisions with business objectives to build systems that are reliable,
                    maintainable, and ready to scale.
                  </p>
                  <p>
                    I have successfully completed over 300 projects across Japan and the Asia-Pacific region, as well as numerous projects
                    throughout Latin America and Europe. Through hands-on experience, I have developed deep familiarity with cross-border
                    projects, multilingual environments, and regional business requirements, including Spanish- and Portuguese-speaking
                    markets such as Brazil, Mexico, Argentina, Chile, Uruguay, and Spain.
                  </p>
                  <p>
                    To accelerate validation and reduce project risk, I can deliver a working prototype or MVP within 48 hours, allowing
                    clients to test assumptions, gather feedback, and make informed decisions early in the development cycle.
                  </p>
                  <p>
                    After launch, I provide ongoing technical support, monitoring, and optimization, ensuring long-term stability,
                    continuous improvement, and smooth system evolution as business needs grow.
                  </p>
                  <p>
                    If you are looking for a senior developer and technical partner who leads a capable team, delivers rapid prototypes,
                    guarantees production-grade reliability, and provides ongoing support beyond launch, I would be glad to discuss how we
                    can work together.
                  </p>
                </div>
              </div>
            </Col>
            <Col lg={5} className="reveal-right">
              <div className="tech-stack-container">
                {[
                  {
                    name: 'Full Stack & Web Architecture',
                    value: 95,
                    subs: 'Node.js, React, Next.js, Laravel, Inertia.js, REST and GraphQL APIs, Scalable System Design'
                  },
                  {
                    name: 'AI, LLMs & Automation',
                    value: 92,
                    subs: 'OpenAI GPT, Hugging Face, LangChain, Rasa, AI Chatbots, Workflow Automation'
                  },
                  {
                    name: 'E-commerce & Shopify',
                    value: 95,
                    subs: 'Shopify Plus, Liquid Architecture, Custom Themes, App Integrations, Payment Optimization'
                  },
                  {
                    name: 'CRM & ERP Systems',
                    value: 88,
                    subs: 'Odoo (Custom Modules), SuiteCRM, Zoho CRM, Business Workflow Automation'
                  },
                  {
                    name: 'Rapid MVP & Development',
                    value: 98,
                    subs: 'Lovable, Cursor, Claude, GitHub Copilot, Fast Prototyping & MVP Delivery'
                  },
                  {
                    name: 'Backend & Data',
                    value: 94,
                    subs: 'Python, FastAPI, Flask, PostgreSQL, MongoDB, MySQL, Redis, Firebase'
                  },
                  {
                    name: 'Cloud & Infrastructure',
                    value: 85,
                    subs: 'AWS, GCP, Docker, Kubernetes, CI/CD Pipelines, Production Deployment'
                  },
                  {
                    name: 'Automation & Integrations',
                    value: 90,
                    subs: 'n8n, Zapier, Make, Voiceflow, API Integrations, System Orchestration'
                  },
                  {
                    name: 'Data & Scraping',
                    value: 92,
                    subs: 'Python-based scraping, Playwright, Selenium, BeautifulSoup, Data Pipelines, ML workflows'
                  }
                ].map((skill, index) => (
                  <div key={index} className="skill-item reveal" style={{ '--delay': index }}>
                    <div className="skill-info">
                      <span>{skill.name}</span>
                      <span>{skill.value}%</span>
                    </div>
                    <div className="skill-subs">
                      {skill.subs.split(',').map((sub, sIdx) => (
                        <Badge key={sIdx} className="skill-badge text-bg-light">
                          {sub.trim()}
                        </Badge>
                      ))}
                    </div>
                    <ProgressBar now={skill.value} />
                  </div>
                ))}
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* Detailed Skills Section */}
      <section id="skills" className="skills-section">
        <Container>
          <Row>
            {/* Languages Column */}
            <Col lg={3} md={6} className="reveal" style={{ '--delay': 1 }}>
              <h3 className="skill-category-title">Languages</h3>
              <div className="skill-icons-grid">
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="C++" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JS" className="skill-icon-img" />
                </div>
              </div>
              <p className="skill-description">
                My favorite languages for systems programming, software engineering, and data analysis.
              </p>
            </Col>

            {/* Front-End Column */}
            <Col lg={3} md={6} className="reveal" style={{ '--delay': 2 }}>
              <h3 className="skill-category-title">Front-End</h3>
              <div className="skill-icons-grid">
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" className="skill-icon-img" />
                </div>
              </div>
              <p className="skill-description">
                My preferred technologies for front-end web development and component design.
              </p>
            </Col>

            {/* Back-End Column */}
            <Col lg={3} md={6} className="reveal" style={{ '--delay': 3 }}>
              <h3 className="skill-category-title">Back-End</h3>
              <div className="skill-icons-grid">
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" alt="Express" className="skill-icon-img" style={{ filter: 'invert(0.5)' }} />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" className="skill-icon-img" />
                </div>
              </div>
              <p className="skill-description">
                My preferred technologies for back-end web programming and database architecture.
              </p>
            </Col>

            {/* Tools Column */}
            <Col lg={3} md={6} className="reveal" style={{ '--delay': 4 }}>
              <h3 className="skill-category-title">Tools</h3>
              <div className="skill-icons-grid">
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VS Code" className="skill-icon-img" />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" className="skill-icon-img" style={{ filter: 'invert(0.2)' }} />
                </div>
                <div className="skill-icon-box">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="Docker" className="skill-icon-img" />
                </div>
              </div>
              <p className="skill-description">
                My favorite tools for version control, code editing, and container orchestration.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
      {/* Work History Section */}
      <section id="work-history" className="work-history-section">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="work-history-left reveal">
                <img src={meImage} alt="Danylo" className="work-history-me" />
              </div>
            </Col>
            <Col lg={6} className="reveal-right">
              <div className="work-history-right">
                <h2 className="section-title">Work History & Impact</h2>
                <div className="work-history-text">
                  <p>
                    I have successfully completed over 300 projects in Japan and the Asia-Pacific region, as well as numerous projects in
                    Latin America and Europe. Through hands-on experience, I have developed a deep understanding of international projects,
                    multilingual environments, and regional business requirements, including Spanish- and Portuguese-speaking markets such
                    as Brazil, Mexico, Argentina, Chile, Uruguay, and Spain.
                  </p>
                  <div className="highlight-box">
                    <p className="mb-0">
                      In recent projects, I redesigned sales flows and e-commerce automation systems that now generate over
                      <strong> $35,000 in monthly revenue</strong>, optimized checkout logic and performance to significantly increase
                      conversion rates without additional advertising spend, and implemented AI-based customer support and automation
                      systems that improved operational efficiency by over <strong>120%</strong>.
                    </p>
                  </div>
                  <p className="mt-4">
                    These solutions reduced internal workload, decreased response times, and improved the quality of communication for both
                    end customers and company stakeholders.
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      {/* Work Experience Section */}
      <section id="experience" className="experience-section">
        <Container>
          <div className="text-center mb-5 reveal">
            <h2 className="section-title text-uppercase">
              My Work Experience
            </h2>
            <p className="lead text-muted mt-3">Here&apos;s what I did before freelancing</p>
          </div>

          <div className="experience-timeline mt-5">
            {[
              {
                company: 'Japan (CrowdWorks)',
                date: 'Apr 2015 – Mar 2018',
                role: 'Frontend Developer',
                desc: 'Delivered responsive, production-ready web frontends for Japanese clients, focusing on clean UI implementation, usability, and maintainable component-based code.'
              },
              {
                company: 'Southeast Asia',
                date: 'Mar 2018 – Sep 2019',
                role: 'Full Stack Developer',
                desc: 'Built and shipped end-to-end web applications across frontend, backend, and database layers, supporting multilingual stakeholders and region-specific requirements.'
              },
              {
                company: 'Global (Upwork, Workana)',
                date: 'Oct 2019 – Present',
                role: 'Senior Full Stack Developer · Technical Lead',
                desc: 'Led international deliveries for clients across APAC, Latin America, and Europe, owning architecture through production operations; focused on scalable systems, automation, performance, and high availability.'
              }
            ].map((item, index) => (
              <div key={index} className="timeline-item reveal">
                <div className="timeline-left reveal-left">
                  <div className="timeline-logo-text">{item.company}</div>
                </div>
                <div className="timeline-node"></div>
                <div className="timeline-arrow"></div>
                <div className="timeline-right reveal-right">
                  <div className="timeline-date">{item.date}</div>
                  <h4 className="timeline-role">{item.role}</h4>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
      {/* Stats Section */}
      <section className="stats-section">
        <Container>
          <Row>
            <Col lg={3} md={6} className="mb-4 reveal" style={{ '--delay': 1 }}>
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="stat-icon icon-blue" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                  </svg>
                </div>
                <div className="stat-content">
                  <div className="stat-number">
                    <Counter end={180} />+
                  </div>
                  <div className="stat-label">Website Development</div>
                </div>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4 reveal" style={{ '--delay': 2 }}>
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="stat-icon icon-purple" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                </div>
                <div className="stat-content">
                  <div className="stat-number">
                    <Counter end={70} />+
                  </div>
                  <div className="stat-label">Online Store Development</div>
                </div>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4 reveal" style={{ '--delay': 3 }}>
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="stat-icon icon-teal" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <div className="stat-content">
                  <div className="stat-number">
                    <Counter end={250} />+
                  </div>
                  <div className="stat-label">Satisfied Customers</div>
                </div>
              </div>
            </Col>
            <Col lg={3} md={6} className="mb-4 reveal" style={{ '--delay': 4 }}>
              <div className="stat-card">
                <div className="stat-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="stat-icon icon-orange" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                  </svg>
                </div>
                <div className="stat-content">
                  <div className="stat-number">
                    <Counter end={20} />+
                  </div>
                  <div className="stat-label">Countries Covered</div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Showcase Slider */}
      <section className="slider-section reveal">
        <Container fluid className="px-0">
          <div className="text-center mb-5">
            <h2 className="section-title text-uppercase">Project Showcase</h2>
            <p className="lead text-muted mt-3">Visual highlights of my development journey</p>
          </div>
          <div className="slider-container">
            {[shopify, dashboard, payment, realEstate, xyser, shopify, dashboard, payment, realEstate, xyser].map((img, idx) => (
              <div key={idx} className="slider-item">
                <div className="slider-card">
                  <img className="slider-img" src={img} alt={`Slide ${idx + 1}`} />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="projects" className="projects-section">
        <Container>
          <div className="text-center mb-5 reveal">
            <h2 className="section-title text-uppercase" style={{ fontSize: '3rem' }}>
              Selected Projects
            </h2>
            <p className="lead text-muted mt-3">A collection of my recent work across the globe</p>
          </div>

          {projects.map((project, index) => (
            <div key={index} className="project-item">
              <Row className="align-items-center">
                <Col lg={6} className={`reveal-${index % 2 === 0 ? 'left' : 'right'} order-lg-${index % 2 === 0 ? '1' : '2'}`}>
                  <div className="project-image-container">
                    <img src={project.image} alt={project.title} className="project-image" />
                  </div>
                </Col>
                <Col lg={6} className={`reveal-${index % 2 === 0 ? 'right' : 'left'} order-lg-${index % 2 === 0 ? '2' : '1'}`}>
                  <div className="project-content">
                    <div className="project-country-badge">
                      <img
                        src={`https://flagcdn.com/w40/${project.countryCode}.png`}
                        alt={project.countryCode}
                        className="country-flag"
                      />
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <Button
                      variant="outline-primary"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="view-details-btn"
                    >
                      View Details
                    </Button>
                  </div>
                </Col>
              </Row>
            </div>
          ))}
        </Container>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="reviews-section">
        <Container>
          <div className="text-center mb-5 reveal">
            <h2 className="section-title text-uppercase">
              Client Reviews on <img src={workGif} alt="Work" />
            </h2>
            <p className="lead text-muted mt-3">
              Feedback from my global partners, with a strong focus on <strong>Latin American</strong> success stories.
            </p>
          </div>
          <Row>
            {reviews.map((review, index) => (
              <Col lg={4} md={6} key={index} className="mb-4 reveal" style={{ '--delay': index % 3 }}>
                <div className="review-card">
                  <div className="review-header">
                    <div className="review-header-left">
                      <img
                        src={`https://flagcdn.com/w40/${review.countryCode}.png`}
                        alt={review.nationality}
                        className="country-flag"
                      />
                      <div>
                        <h4 className="review-author">{review.name}</h4>
                        <span className="review-nationality">{review.nationality}</span>
                      </div>
                    </div>
                    <div className="star-rating">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                      <span className="ms-1 fw-bold">{review.rating.toFixed(1)}</span>
                    </div>
                  </div>
                  <p className="review-feedback">&quot;{review.feedback}&quot;</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Thank You Section */}
      <section className="thank-you-section reveal">
        <div className="flower-shower">
          {flowers.map((f) => (
            <div key={f.id} className="flower" style={{ 
              left: f.left,
              fontSize: f.fontSize,
              animationDelay: f.delay,
              animationDuration: f.duration,
              opacity: 0
            }}>
              {f.emoji}
            </div>
          ))}
        </div>
        <Container>
          <div className="thank-you-card">
            <img src={thankYouImg} alt="Thank You" className="thank-you-img" />
            <h2 className="thank-you-title">Thank You!</h2>
            <p className="thank-you-message">
              Thank you for visiting my portfolio. I truly appreciate your time and interest in my work. 
              Whether you&apos;re looking for a technical partner or just exploring, I hope you found inspiration here. 
              Looking forward to the possibility of working together!
            </p>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="portfolio-footer">
        <Container>
          <span className="footer-logo">Danylo Khrystych</span>
          <p className="footer-copyright">
            &copy; 2023 All rights reserved. Built with precision and passion.
          </p>
        </Container>
      </footer>
    </div>
  );
};

export default Portfolio;
