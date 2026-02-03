import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Row, Col, Button, ProgressBar, Badge, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useTranslation, Trans } from 'react-i18next';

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
  const { t, i18n } = useTranslation();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState([]);
  const [smoke, setSmoke] = useState([]);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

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

  const techStack = [
    {
      name: t('skills.techStack.fullStack.name'),
      value: 95,
      subs: t('skills.techStack.fullStack.subs')
    },
    {
      name: t('skills.techStack.ai.name'),
      value: 92,
      subs: t('skills.techStack.ai.subs')
    },
    {
      name: t('skills.techStack.ecommerce.name'),
      value: 95,
      subs: t('skills.techStack.ecommerce.subs')
    },
    {
      name: t('skills.techStack.crm.name'),
      value: 88,
      subs: t('skills.techStack.crm.subs')
    },
    {
      name: t('skills.techStack.mvp.name'),
      value: 98,
      subs: t('skills.techStack.mvp.subs')
    },
    {
      name: t('skills.techStack.backend.name'),
      value: 94,
      subs: t('skills.techStack.backend.subs')
    },
    {
      name: t('skills.techStack.cloud.name'),
      value: 85,
      subs: t('skills.techStack.cloud.subs')
    },
    {
      name: t('skills.techStack.automation.name'),
      value: 90,
      subs: t('skills.techStack.automation.subs')
    },
    {
      name: t('skills.techStack.scraping.name'),
      value: 92,
      subs: t('skills.techStack.scraping.subs')
    }
  ];

  const experience = [
    {
      company: t('experience.item1.company'),
      date: t('experience.item1.date'),
      role: t('experience.item1.role'),
      desc: t('experience.item1.desc')
    },
    {
      company: t('experience.item2.company'),
      date: t('experience.item2.date'),
      role: t('experience.item2.role'),
      desc: t('experience.item2.desc')
    },
    {
      company: t('experience.item3.company'),
      date: t('experience.item3.date'),
      role: t('experience.item3.role'),
      desc: t('experience.item3.desc')
    }
  ];

  const projects = [
    {
      title: t('projects.project1.title'),
      image: petelect,
      link: 'https://petelect.jp',
      countryCode: 'jp',
      description: t('projects.project1.description')
    },
    {
      title: t('projects.project2.title'),
      image: cosmetic,
      link: 'https://h-jp.fujifilm.com',
      countryCode: 'jp',
      description: t('projects.project2.description')
    },
    {
      title: t('projects.project3.title'),
      image: cocoa,
      link: 'https://cocoa-chocolate-contest-system.netlify.app',
      countryCode: 'co',
      description: t('projects.project3.description')
    },
    {
      title: t('projects.project4.title'),
      image: onyx,
      link: 'https://onyxofertas.store',
      countryCode: 'br',
      description: t('projects.project4.description')
    },
    {
      title: t('projects.project5.title'),
      image: passline,
      link: 'https://passline.com.ar',
      countryCode: 'ar',
      description: t('projects.project5.description')
    },
    {
      title: t('projects.project6.title'),
      image: finance,
      link: 'https://smarty-chart.netlify.app',
      countryCode: 'us',
      description: t('projects.project6.description')
    },
    {
      title: t('projects.project7.title'),
      image: mexicowBrand,
      link: 'https://www.bellabarnett.com',
      countryCode: 'mx',
      description: t('projects.project7.description')
    },
    {
      title: t('projects.project8.title'),
      image: hkCompany,
      link: 'https://www.solistra.tech',
      countryCode: 'hk',
      description: t('projects.project8.description')
    }
  ];

  const reviews = [
    {
      name: 'Ricardo Silva',
      nationality: t('reviews.nationalities.Brazil'),
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Excellent professional! Danylo was extremely patient and helpful throughout the entire process, especially when we had to make changes to the product list. He delivered everything on time, with high quality, and demonstrated great technical knowledge of Shopify and DSers.'
    },
    {
      name: 'Martina González',
      nationality: t('reviews.nationalities.Argentina'),
      countryCode: 'ar',
      rating: 5.0,
      feedback:
        'Danylo estuvo siempre a disposición, súper atento y proactivo durante todo el proceso. Un trabajo estimado para 7 dias lo entregó en solo 2, con una calidad impecable y manteniendo una comunicación constante. Realmente destacó por su profesionalismo y compromiso.'
    },
    {
      name: 'Alejandro Morales',
      nationality: t('reviews.nationalities.Mexico'),
      countryCode: 'mx',
      rating: 5.0,
      feedback:
        'Danylo es un experto total. Nos ayudó a migrar nuestro sistema de ventas sin ninguna interrupción. Su atención al detalle y capacidad técnica son sobresalientes. Muy profesional en todo momento.'
    },
    {
      name: 'Carlos Mendez',
      nationality: t('reviews.nationalities.Colombia'),
      countryCode: 'co',
      rating: 5.0,
      feedback:
        'Gracias por tu compromiso, logramos concretar un proyecto retador con alta complejidad de forma satisfactoria. Su capacidad para resolver problemas técnicos difíciles fue clave para nuestro éxito.'
    },
    {
      name: 'Gustavo Oliveira',
      nationality: t('reviews.nationalities.Brazil'),
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Incrível! Danylo ajudou a escalar nossa operação de e-commerce com automações personalizadas. O retorno sobre o investimento foi imediato. Recomendo fortemente para qualquer projeto complexo.'
    },
    {
      name: 'Valentina Rossi',
      nationality: t('reviews.nationalities.Uruguay'),
      countryCode: 'uy',
      rating: 5.0,
      feedback:
        'Trabajar con Danylo ha sido una experiencia excelente. Finalizó la fase del proyecto con gran eficiencia y dedicación. Es una persona muy amable, comprensiva y siempre dispuesta a guiarte en cada paso. Su enfoque resolutivo es inigualable.'
    },
    {
      name: 'Sebastián Tapia',
      nationality: t('reviews.nationalities.Chile'),
      countryCode: 'cl',
      rating: 5.0,
      feedback:
        'Danylo superó todas nuestras expectativas. Resolvió una integración de API compleja en tiempo récord. Altamente recomendado por su liderazgo técnico y honestidad en todo el proceso.'
    },
    {
      name: 'Javier López',
      nationality: t('reviews.nationalities.Spain'),
      countryCode: 'es',
      rating: 5.0,
      feedback:
        'Un profesional de primer nivel. Su capacidad para gestionar equipos y entregar resultados bajo presión es increíble. Implementó soluciones escalables que mejoraron drásticamente nuestro rendimiento.'
    },
    {
      name: 'Sofia Domínguez',
      nationality: t('reviews.nationalities.Brazil'),
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Excelente experiencia. Danylo entendió perfectamente nuestras necesidades y entregó un producto final robusto y escalable. La comunicación fue fluida y siempre estuvo disponible para resolver dudas.'
    },
    {
      name: 'Ana Pereira',
      nationality: t('reviews.nationalities.Portugal'),
      countryCode: 'pt',
      rating: 5.0,
      feedback:
        'Excelente comunicação e entrega técnica. O Danylo entende profundamente as necessidades do negócio e traduz em código impecável. É raro encontrar alguém com tanta visão estratégica e técnica ao mesmo tempo.'
    },
    {
      name: 'Michael Brown',
      nationality: t('reviews.nationalities.United States'),
      countryCode: 'us',
      rating: 5.0,
      feedback:
        'Danylo is my go-to developer for complex builds. Fast, reliable, and always suggests better ways to implement features. He transformed our checkout flow and increased conversions by 25%.'
    },
    {
      name: 'Elena Ruiz',
      nationality: t('reviews.nationalities.Mexico'),
      countryCode: 'mx',
      rating: 5.0,
      feedback:
        'El mejor desarrollador con el que he trabajado. Entrega rápida, soporte constante y un código muy limpio. Siempre está dispuesto a ayudar y encontrar la mejor solución para el cliente.'
    },
    {
      name: 'Fernanda Santos',
      nationality: t('reviews.nationalities.Brazil'),
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Profissionalismo impecável. Danylo não apenas desenvolveu o site, mas também nos orientou sobre as melhores práticas de SEO e conversão no mercado brasileiro. Muito satisfeito com o resultado.'
    },
    {
      name: 'Marcos Lima',
      nationality: t('reviews.nationalities.Brazil'),
      countryCode: 'br',
      rating: 5.0,
      feedback:
        'Entrega extremamente rápida e de alta qualidade. Danylo resolveu problemas que otros desenvolvedores não conseguiram. Sua expertise em Shopify é evidente. Com certeza trabalharemos juntos novamente.'
    },
    {
      name: 'Roberto Valdés',
      nationality: t('reviews.nationalities.Mexico'),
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
              <Nav.Link href="#about">{t('nav.about')}</Nav.Link>
              <Nav.Link href="#work-history">{t('nav.workHistory')}</Nav.Link>
              <Nav.Link href="#experience">{t('nav.experience')}</Nav.Link>
              <Nav.Link href="#projects">{t('nav.projects')}</Nav.Link>
              <Nav.Link href="#reviews">{t('nav.reviews')}</Nav.Link>
              <NavDropdown
                title={
                  <span className="d-flex align-items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="me-2"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="2" y1="12" x2="22" y2="12"></line>
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                    <img
                      src={`https://flagcdn.com/w20/${
                        i18n.language === 'pt-BR' ? 'br' : 
                        i18n.language === 'es' ? 'es' : 
                        i18n.language === 'ja' ? 'jp' : 
                        i18n.language === 'de' ? 'de' : 
                        i18n.language === 'fr' ? 'fr' : 
                        i18n.language === 'zh' ? 'cn' : 
                        'us'
                      }.png`}
                      alt={i18n.language}
                      className="me-2"
                      style={{ width: '20px', height: 'auto', borderRadius: '2px' }}
                    />
                    {
                      i18n.language === 'pt-BR' ? 'Português' : 
                      i18n.language === 'es' ? 'Español' : 
                      i18n.language === 'ja' ? '日本語' : 
                      i18n.language === 'de' ? 'Deutsch' : 
                      i18n.language === 'fr' ? 'Français' : 
                      i18n.language === 'zh' ? '中文' : 
                      'English'
                    }
                  </span>
                }
                id="language-nav-dropdown"
              >
                <NavDropdown.Item onClick={() => changeLanguage('en')} className="d-flex align-items-center">
                  <img
                    src="https://flagcdn.com/w20/us.png"
                    alt="English"
                    className="me-2"
                    style={{ width: '20px', borderRadius: '2px' }}
                  />
                  English
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('pt-BR')} className="d-flex align-items-center">
                  <img
                    src="https://flagcdn.com/w20/br.png"
                    alt="Português"
                    className="me-2"
                    style={{ width: '20px', borderRadius: '2px' }}
                  />
                  Português (Brasil)
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('es')} className="d-flex align-items-center">
                  <img
                    src="https://flagcdn.com/w20/es.png"
                    alt="Español"
                    className="me-2"
                    style={{ width: '20px', borderRadius: '2px' }}
                  />
                  Español
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('ja')} className="d-flex align-items-center">
                  <img
                    src="https://flagcdn.com/w20/jp.png"
                    alt="日本語"
                    className="me-2"
                    style={{ width: '20px', borderRadius: '2px' }}
                  />
                  日本語
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('de')} className="d-flex align-items-center">
                  <img
                    src="https://flagcdn.com/w20/de.png"
                    alt="Deutsch"
                    className="me-2"
                    style={{ width: '20px', borderRadius: '2px' }}
                  />
                  Deutsch
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('fr')} className="d-flex align-items-center">
                  <img
                    src="https://flagcdn.com/w20/fr.png"
                    alt="Français"
                    className="me-2"
                    style={{ width: '20px', borderRadius: '2px' }}
                  />
                  Français
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => changeLanguage('zh')} className="d-flex align-items-center">
                  <img
                    src="https://flagcdn.com/w20/cn.png"
                    alt="中文"
                    className="me-2"
                    style={{ width: '20px', borderRadius: '2px' }}
                  />
                  中文
                </NavDropdown.Item>
              </NavDropdown>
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
                <h1 className="hero-name">{t('hero.hello')}</h1>
                <p className="hero-role">{t('hero.role')}</p>
                <div className="d-flex gap-3">
                  <Button variant="primary" size="lg" className="rounded-pill px-4">
                    {t('hero.aboutMe')}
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
                <h2 className="section-title reveal">{t('about.title')}</h2>
                <h3 className="sub-heading reveal">{t('about.subHeading')}</h3>
                <div className="description-text reveal">
                  <p>{t('about.p1')}</p>
                  <p>{t('about.p2')}</p>
                  <p>{t('about.p3')}</p>
                  <p>{t('about.p4')}</p>
                  <p>{t('about.p5')}</p>
                  <p>{t('about.p6')}</p>
                  <p>{t('about.p7')}</p>
                </div>
              </div>
            </Col>
            <Col lg={5} className="reveal-right">
              <div className="tech-stack-container">
                {techStack.map((skill, index) => (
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
      <section id="skills" className="skills-section py-5">
        <Container>
          <div className="section-title-container text-center mb-5 reveal">
            <h2 className="section-title">{t('skills.title')}</h2>
            <div className="section-title-underline"></div>
          </div>
          <Row>
            {/* Languages Column */}
            <Col lg={3} md={6} className="reveal" style={{ '--delay': 1 }}>
              <h3 className="skill-category-title">{t('skills.languages')}</h3>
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
                {t('skills.languagesDesc')}
              </p>
            </Col>

            {/* Front-End Column */}
            <Col lg={3} md={6} className="reveal" style={{ '--delay': 2 }}>
              <h3 className="skill-category-title">{t('skills.frontEnd')}</h3>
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
                {t('skills.frontEndDesc')}
              </p>
            </Col>

            {/* Back-End Column */}
            <Col lg={3} md={6} className="reveal" style={{ '--delay': 3 }}>
              <h3 className="skill-category-title">{t('skills.backEnd')}</h3>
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
                {t('skills.backEndDesc')}
              </p>
            </Col>

            {/* Tools Column */}
            <Col lg={3} md={6} className="reveal" style={{ '--delay': 4 }}>
              <h3 className="skill-category-title">{t('skills.tools')}</h3>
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
                {t('skills.toolsDesc')}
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
                <h2 className="section-title">{t('workHistory.title')}</h2>
                <div className="work-history-text">
                  <p>
                    {t('workHistory.text')}
                  </p>
                  <div className="highlight-box">
                    <p className="mb-0">
                      <Trans i18nKey="workHistory.highlight">
                        In recent projects, I redesigned sales flows and e-commerce automation systems that now generate over
                        <strong> $35,000 in monthly revenue</strong>, optimized checkout logic and performance to significantly increase
                        conversion rates without additional advertising spend, and implemented AI-based customer support and automation
                        systems that improved operational efficiency by over <strong>120%</strong>.
                      </Trans>
                    </p>
                  </div>
                  <p className="mt-4">
                    {t('workHistory.footer')}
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
              {t('experience.title')}
            </h2>
            <p className="lead text-muted mt-3">{t('experience.subtitle')}</p>
          </div>

          <div className="experience-timeline mt-5">
            {experience.map((item, index) => (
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
                  <div className="stat-label">{t('workHistory.webDev')}</div>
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
                  <div className="stat-label">{t('workHistory.storeDev')}</div>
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
                  <div className="stat-label">{t('workHistory.customers')}</div>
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
                  <div className="stat-label">{t('workHistory.countries')}</div>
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
            <h2 className="section-title text-uppercase">{t('showcase.title')}</h2>
            <p className="lead text-muted mt-3">{t('showcase.subtitle')}</p>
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
              {t('projects.title')}
            </h2>
            <p className="lead text-muted mt-3">{t('projects.subtitle')}</p>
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
                      {t('projects.viewDetails')}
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
              <Trans i18nKey="reviews.title">
                Client Reviews on <img src={workGif} alt="Work" />
              </Trans>
            </h2>
            <p className="lead text-muted mt-3">
              <Trans i18nKey="reviews.subtitle">
                Feedback from my global partners, with a strong focus on <strong>Latin American</strong> success stories.
              </Trans>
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
            <h2 className="thank-you-title">{t('thankYou.title')}</h2>
            <p className="thank-you-message">
              {t('thankYou.message')}
            </p>
          </div>
        </Container>
      </section>

      {/* Footer */}
      <footer className="portfolio-footer">
        <Container>
          <span className="footer-logo">Danylo Khrystych</span>
          <p className="footer-copyright">
            {t('footer.copyright')}
          </p>
        </Container>
      </footer>
    </div>
  );
};

export default Portfolio;
