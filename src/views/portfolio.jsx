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
    <div className="portfolio-container">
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

      <style>{`
        .portfolio-container {
          background: #fff;
          min-height: 100vh;
          font-family: 'Open Sans', sans-serif;
        }

        /* Header Styles */
        .portfolio-header {
          padding: 15px 0;
          background: #53409a !important;
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }

        .navbar-brand {
          color: #fff !important;
          font-weight: 800 !important;
          letter-spacing: 1px;
          display: flex;
          align-items: center;
        }

        .header-avatar {
          height: 50px;
          width: 50px;
          border-radius: 50%;
          margin-right: 15px;
          object-fit: cover;
          border: 2px solid rgba(255, 255, 255, 0.2);
        }

        .header-gif {
          height: 35px;
          border-radius: 4px;
          margin-left: 10px;
        }

        @media (max-width: 991px) {
          .portfolio-header {
            padding: 10px 0;
          }
          .header-avatar {
            height: 40px;
            width: 40px;
            margin-right: 10px;
          }
          .header-gif {
            height: 25px;
            margin-left: 5px;
          }
          .navbar-brand {
            font-size: 1.25rem !important;
          }
          .nav-link {
            margin: 10px 0;
            padding-left: 15px !important;
          }
          .nav-link::after {
            left: 0;
            transform: none;
          }
          .nav-link:hover::after {
            width: 50px;
          }
        }

        .nav-link {
          color: rgba(255, 255, 255, 0.85) !important;
          font-weight: 600;
          margin: 0 12px;
          position: relative;
          transition: all 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: #fff;
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }

        .nav-link:hover {
          color: #fff !important;
        }

        .nav-link:hover::after {
          width: 80%;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          height: calc(100vh - 80px);
          overflow: hidden;
          display: flex;
          align-items: center;
          background: #000; /* Fallback to black for better contrast with video */
        }

        .hero-video {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.3); /* Darker overlay to make white text readable */
          z-index: 2;
        }

        .hero-split {
          position: absolute;
          top: 0;
          right: 0;
          width: 50%;
          height: 100%;
          background: rgba(244, 247, 250, 0.9); /* Semi-transparent to show video underneath */
          clip-path: polygon(20% 0, 100% 0, 100% 100%, 0% 100%);
          z-index: 3;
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
          z-index: 10;
          padding-left: 50px;
          animation: fadeInUp 1s ease-out;
        }

        .hero-image-container {
          position: relative;
          z-index: 10;
          display: flex;
          justify-content: center;
          align-items: center;
          padding-left: 100px;
          animation: fadeInRight 1s ease-out;
        }

        .hero-image {
          width: 350px;
          height: 350px;
          max-width: 80vw;
          max-height: 80vw;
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
            min-height: calc(100vh - 70px);
            padding: 40px 0;
            display: flex;
            justify-content: center;
          }
          .hero-content {
            padding-left: 0;
            margin-bottom: 40px;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .hero-image-container {
            padding-left: 0;
            order: -1;
            margin-bottom: 30px;
          }
          .hero-name {
            font-size: 2.5rem;
          }
          .hero-role {
            font-size: 1.25rem;
          }
          .hero-image {
            width: 250px;
            height: 250px;
            border-width: 10px;
          }
        }

        @media (max-width: 575px) {
          .hero-name {
            font-size: 2rem;
          }
          .hero-image {
            width: 200px;
            height: 200px;
            border-width: 8px;
          }
          .hero-section {
            padding: 30px 15px;
          }
        }

        /* About Section Styles */
        .about-section {
          padding: 60px 0 20px;
          background: #fff;
        }

        .about-banner-img {
          width: 100%;
          height: auto;
          border-radius: 15px;
          margin-bottom: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #3f4d67;
          margin-bottom: 20px;
          position: relative;
          display: inline-block;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 50px;
          height: 4px;
          background: #1dc4e9;
          border-radius: 2px;
        }

        .sub-heading {
          font-size: 1.25rem;
          color: #1dc4e9;
          font-weight: 600;
          margin-bottom: 25px;
        }

        .description-text {
          color: #6c757d;
          line-height: 1.8;
          font-size: 1rem;
          text-align: justify;
        }

        .tech-stack-container {
          padding-left: 40px;
        }

        .skill-item {
          margin-bottom: 25px;
        }

        .skill-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-weight: 600;
          color: #3f4d67;
        }

        .skill-subs {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 12px;
        }

        .skill-badge {
          background-color: #f4f7fa !important;
          color: #3f4d67 !important;
          font-weight: 500;
          font-size: 0.7rem;
          padding: 4px 8px;
          border: 1px solid #e2e8f0;
          border-radius: 4px;
        }

        .progress {
          height: 8px;
          border-radius: 4px;
          background-color: #f4f7fa;
        }

        .progress-bar {
          background: linear-gradient(to right, #1dc4e9, #a389d4);
        }

        @media (max-width: 991px) {
          .about-section {
            padding: 40px 0 20px;
          }
          .section-title {
            font-size: 2rem;
          }
          .sub-heading {
            font-size: 1.1rem;
          }
          .description-text {
            font-size: 0.95rem;
            text-align: left;
          }
          .about-banner-img {
            margin-bottom: 30px;
          }
          .tech-stack-container {
            padding-left: 0;
            margin-top: 50px;
          }
          .skill-item {
            margin-bottom: 20px;
          }
          .skill-info {
            font-size: 0.95rem;
          }
          .skill-badge {
            font-size: 0.65rem;
            padding: 3px 6px;
          }
        }

        @media (max-width: 575px) {
          .about-section {
            padding: 30px 0 20px;
          }
          .section-title {
            font-size: 1.75rem;
          }
          .sub-heading {
            font-size: 1rem;
            margin-bottom: 20px;
          }
          .description-text {
            font-size: 0.9rem;
            line-height: 1.7;
          }
          .about-banner-img {
            margin-bottom: 25px;
            border-radius: 10px;
          }
          .skill-item {
            margin-bottom: 18px;
          }
          .skill-info {
            font-size: 0.9rem;
            flex-direction: column;
            gap: 5px;
          }
          .skill-subs {
            gap: 4px;
            margin-bottom: 10px;
          }
          .skill-badge {
            font-size: 0.6rem;
            padding: 2px 5px;
          }
        }

        /* Reveal Animation */
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }

        .reveal.active {
          opacity: 1;
          transform: translateY(0);
        }

        .reveal-left {
          opacity: 0;
          transform: translateX(-50px);
          transition: all 0.8s ease-out;
        }

        .reveal-left.active {
          opacity: 1;
          transform: translateX(0);
        }

        .reveal-right {
          opacity: 0;
          transform: translateX(50px);
          transition: all 0.8s ease-out;
        }

        .reveal-right.active {
          opacity: 1;
          transform: translateX(0);
        }

        .skill-item {
          transition-delay: calc(var(--delay) * 100ms);
        }

        /* Work History Styles */
        .work-history-section {
          padding: 60px 0;
          background: #f4f7fa;
          overflow: hidden;
        }

        .work-history-left {
          position: relative;
          height: 500px;
          border-radius: 20px;
          overflow: hidden;
          background: url(${workHistoryBg}) no-repeat center center;
          background-size: cover;
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }

        .work-history-me {
          position: absolute;
          bottom: 0;
          left: 70%;
          height: 90%;
          z-index: 2;
          opacity: 0;
          transform: translateY(100px);
        }

        .work-history-left.active .work-history-me {
          animation: riseAndCenter 3s cubic-bezier(0.17, 0.67, 0.83, 0.67) forwards;
        }

        @keyframes riseAndCenter {
          0% {
            opacity: 0;
            transform: translateY(100px);
            left: 70%;
          }
          45% {
            opacity: 1;
            transform: translateY(0);
            left: 70%;
          }
          100% {
            opacity: 1;
            transform: translate(-50%, 0);
            left: 50%;
          }
        }

        .work-history-right {
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .work-history-text {
          color: #6c757d;
          line-height: 1.8;
          font-size: 1.1rem;
        }

        .highlight-box {
          background: #fff;
          padding: 25px;
          border-radius: 15px;
          border-left: 5px solid #1dc4e9;
          margin-top: 30px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
        }

        @media (max-width: 991px) {
          .work-history-section {
            padding: 50px 0;
          }
          .work-history-left {
            height: 400px;
            margin-bottom: 30px;
            border-radius: 15px;
          }
          .work-history-me {
            right: 0;
          }
          .work-history-right {
            padding: 0;
          }
          .work-history-text {
            font-size: 1rem;
            line-height: 1.7;
          }
          .highlight-box {
            padding: 20px;
            margin-top: 25px;
            border-radius: 12px;
          }
        }

        @media (max-width: 767px) {
          .work-history-section {
            padding: 40px 0;
          }
          .work-history-left {
            height: 350px;
            margin-bottom: 25px;
            border-radius: 12px;
          }
          .work-history-text {
            font-size: 0.95rem;
            line-height: 1.6;
          }
          .highlight-box {
            padding: 18px;
            margin-top: 20px;
            border-left-width: 4px;
          }
        }

        @media (max-width: 575px) {
          .work-history-section {
            padding: 30px 0;
          }
          .work-history-left {
            height: 300px;
            margin-bottom: 20px;
            border-radius: 10px;
          }
          .work-history-right {
            padding: 0 15px;
          }
          .work-history-text {
            font-size: 0.9rem;
            line-height: 1.6;
          }
          .highlight-box {
            padding: 15px;
            margin-top: 18px;
            border-radius: 10px;
            border-left-width: 3px;
          }
          .highlight-box p {
            font-size: 0.9rem;
            margin-bottom: 0;
          }
        }

        /* Timeline Styles */
        .experience-section {
          padding: 80px 0 40px;
          background: linear-gradient(rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.85)), url(${workBack}) no-repeat center center;
          background-size: cover;
          background-attachment: fixed;
        }

        .experience-timeline {
          position: relative;
          padding: 40px 0;
        }

        .experience-timeline::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          width: 2px;
          height: 100%;
          background: #e2e8f0;
          transform: translateX(-50%);
        }

        .timeline-item {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          width: 100%;
          margin-bottom: 40px;
          position: relative;
        }

        .timeline-item:last-child {
          margin-bottom: 0;
        }

        .timeline-left {
          width: 45%;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          padding-right: 40px;
          text-align: right;
        }

        .timeline-right {
          width: 45%;
          padding-left: 40px;
        }

        .timeline-node {
          position: absolute;
          left: 50%;
          top: 15px;
          width: 16px;
          height: 16px;
          background: #fff;
          border: 2px solid #1dc4e9;
          border-radius: 50%;
          transform: translateX(-50%);
          z-index: 2;
        }

        .timeline-arrow {
          position: absolute;
          left: 50%;
          top: 15px;
          width: 0;
          height: 0;
          border-top: 8px solid transparent;
          border-bottom: 8px solid transparent;
          border-right: 12px solid #a389d4;
          margin-left: 20px;
          z-index: 1;
        }

        .timeline-logo-text {
          font-size: 1.8rem;
          font-weight: 700;
          color: #adb5bd;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .timeline-date {
          font-size: 0.95rem;
          color: #adb5bd;
          margin-bottom: 5px;
        }

        .timeline-role {
          font-size: 1.25rem;
          font-weight: 700;
          color: #3f4d67;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .timeline-desc {
          color: #6c757d;
          line-height: 1.6;
          font-size: 1rem;
        }

        .line-divider {
          flex-grow: 1;
          height: 1px;
          background: #e2e8f0;
          margin: 0 20px;
        }

        .experience-section .section-title {
          font-size: 3rem;
        }

        @media (max-width: 991px) {
          .experience-section {
            padding: 60px 0 30px;
            background-attachment: scroll;
          }
          .experience-section .section-title {
            font-size: 2.5rem;
          }
          .timeline-logo-text {
            font-size: 1.5rem;
          }
          .timeline-role {
            font-size: 1.1rem;
          }
          .timeline-desc {
            font-size: 0.95rem;
          }
        }

        @media (max-width: 767px) {
          .experience-section {
            padding: 50px 0 30px;
          }
          .experience-section .section-title {
            font-size: 2rem;
          }
          .experience-timeline {
            padding: 30px 0;
          }
          .experience-timeline::before {
            left: 30px;
          }
          .timeline-item {
            flex-direction: column;
            padding-left: 60px;
            margin-bottom: 35px;
          }
          .timeline-left, .timeline-right {
            width: 100%;
            padding: 0;
            text-align: left;
            justify-content: flex-start;
          }
          .timeline-left {
            margin-bottom: 15px;
          }
          .timeline-node {
            left: 30px;
            width: 14px;
            height: 14px;
          }
          .timeline-arrow {
            display: none;
          }
          .line-divider {
            display: none;
          }
          .timeline-logo-text {
            font-size: 1.3rem;
          }
          .timeline-role {
            font-size: 1rem;
          }
          .timeline-desc {
            font-size: 0.9rem;
            line-height: 1.5;
          }
        }

        @media (max-width: 575px) {
          .experience-section {
            padding: 40px 0 25px;
          }
          .experience-section .section-title {
            font-size: 1.75rem;
          }
          .experience-timeline {
            padding: 25px 0;
          }
          .experience-timeline::before {
            left: 25px;
            width: 1.5px;
          }
          .timeline-item {
            padding-left: 50px;
            margin-bottom: 30px;
          }
          .timeline-node {
            left: 25px;
            width: 12px;
            height: 12px;
          }
          .timeline-logo-text {
            font-size: 1.1rem;
          }
          .timeline-date {
            font-size: 0.85rem;
          }
          .timeline-role {
            font-size: 0.95rem;
            margin-bottom: 8px;
          }
          .timeline-desc {
            font-size: 0.85rem;
            line-height: 1.5;
          }
        }

        /* Project Section Styles */
        .projects-section {
          padding: 40px 0 80px;
          background: #fff;
        }

        .project-item {
          margin-bottom: 100px;
        }

        .project-item:last-child {
          margin-bottom: 0;
        }

        .project-image-container {
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          transition: transform 0.5s ease;
        }

        .project-image-container:hover {
          transform: translateY(-10px);
        }

        .project-image {
          width: 100%;
          height: auto;
          display: block;
        }

        .project-content {
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          height: 100%;
        }

        .project-title {
          font-size: 2rem;
          font-weight: 700;
          color: #3f4d67;
          margin-bottom: 20px;
        }

        .project-description {
          font-size: 1.1rem;
          color: #6c757d;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .view-details-btn {
          width: fit-content;
          padding: 12px 30px;
          font-weight: 600;
          border-radius: 50px;
          transition: all 0.3s ease;
        }

        .view-details-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(29, 196, 233, 0.3);
        }

        .projects-section .section-title {
          font-size: 3rem;
          margin-bottom: 15px;
        }

        .projects-section .lead {
          font-size: 1.1rem;
          margin-bottom: 50px;
        }

        @media (max-width: 991px) {
          .projects-section {
            padding: 40px 0 60px;
          }
          .projects-section .section-title {
            font-size: 2.5rem;
            margin-bottom: 12px;
          }
          .projects-section .lead {
            font-size: 1rem;
            margin-bottom: 40px;
          }
          .project-item {
            margin-bottom: 60px;
          }
          .project-image-container {
            border-radius: 15px;
            box-shadow: 0 15px 30px rgba(0,0,0,0.1);
            margin-bottom: 25px;
          }
          .project-content {
            padding: 0;
            text-align: center;
            align-items: center;
          }
          .project-title {
            font-size: 1.75rem;
            margin-bottom: 15px;
          }
          .project-description {
            font-size: 1rem;
            line-height: 1.7;
            margin-bottom: 25px;
          }
          .project-country-badge {
            justify-content: center;
            margin-bottom: 12px;
          }
          .view-details-btn {
            padding: 10px 25px;
            font-size: 0.95rem;
          }
        }

        @media (max-width: 767px) {
          .projects-section {
            padding: 30px 0 50px;
          }
          .projects-section .section-title {
            font-size: 2rem;
            margin-bottom: 10px;
          }
          .projects-section .lead {
            font-size: 0.95rem;
            margin-bottom: 35px;
            padding: 0 15px;
          }
          .project-item {
            margin-bottom: 50px;
          }
          .project-image-container {
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.08);
            margin-bottom: 20px;
          }
          .project-content {
            padding: 0 10px;
          }
          .project-title {
            font-size: 1.5rem;
            margin-bottom: 12px;
          }
          .project-description {
            font-size: 0.95rem;
            line-height: 1.6;
            margin-bottom: 20px;
          }
          .project-country-badge {
            margin-bottom: 10px;
          }
          .project-country-badge .country-flag {
            width: 40px;
            height: 28px;
          }
          .view-details-btn {
            padding: 10px 20px;
            font-size: 0.9rem;
            width: 100%;
            max-width: 250px;
          }
        }

        @media (max-width: 575px) {
          .projects-section {
            padding: 25px 0 40px;
          }
          .projects-section .section-title {
            font-size: 1.75rem;
            margin-bottom: 8px;
          }
          .projects-section .lead {
            font-size: 0.9rem;
            margin-bottom: 30px;
            padding: 0 10px;
          }
          .project-item {
            margin-bottom: 40px;
          }
          .project-image-container {
            border-radius: 10px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.08);
            margin-bottom: 18px;
          }
          .project-content {
            padding: 0 5px;
          }
          .project-title {
            font-size: 1.25rem;
            margin-bottom: 10px;
            line-height: 1.3;
          }
          .project-description {
            font-size: 0.9rem;
            line-height: 1.6;
            margin-bottom: 18px;
          }
          .project-country-badge {
            margin-bottom: 8px;
          }
          .project-country-badge .country-flag {
            width: 35px;
            height: 25px;
            border-radius: 3px;
          }
          .view-details-btn {
            padding: 9px 18px;
            font-size: 0.85rem;
            width: 100%;
            max-width: 220px;
          }
        }

        /* Slider Section Styles */
        .slider-section {
          padding: 20px 0 60px;
          background: #f4f7fa;
          overflow: hidden;
        }

        .slider-section .section-title {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }

        .slider-section .lead {
          font-size: 1.1rem;
          margin-bottom: 40px;
        }

        .slider-container {
          display: flex;
          width: 266.67%; /* Adjusted for smaller image width (100% / 15% * 2) */
          animation: slide 10s linear infinite;
        }

        .slider-item {
          flex: 0 0 15%; /* Smaller width for images */
          padding: 0 10px;
          max-width: 400px;
        }

        .slider-card {
          height: 200px;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          background: #fff;
          transition: transform 0.3s ease;
          margin: 0 auto;
        }

        .slider-card:hover {
          transform: scale(1.05);
        }

        .slider-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @keyframes slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @media (max-width: 991px) {
          .slider-section {
            padding: 20px 0 50px;
          }
          .slider-section .section-title {
            font-size: 2rem;
            margin-bottom: 12px;
          }
          .slider-section .lead {
            font-size: 1rem;
            margin-bottom: 30px;
          }
          .slider-item {
            flex: 0 0 25%; /* Smaller width on tablet */
            padding: 0 8px;
            max-width: 360px;
          }
          .slider-container {
            width: 400%; /* Adjusted for smaller width */
          }
          .slider-card {
            height: 180px;
            border-radius: 12px;
          }
        }

        @media (max-width: 767px) {
          .slider-section {
            padding: 20px 0 40px;
          }
          .slider-section .section-title {
            font-size: 1.75rem;
            margin-bottom: 10px;
          }
          .slider-section .lead {
            font-size: 0.95rem;
            margin-bottom: 25px;
            padding: 0 15px;
          }
          .slider-item {
            flex: 0 0 35%; /* Smaller width on medium mobile */
            padding: 0 6px;
            max-width: 320px;
          }
          .slider-container {
            width: 571.43%; /* Adjusted for smaller width */
          }
          .slider-card {
            height: 160px;
            border-radius: 10px;
          }
        }

        @media (max-width: 575px) {
          .slider-section {
            padding: 15px 0 35px;
          }
          .slider-section .section-title {
            font-size: 1.5rem;
            margin-bottom: 8px;
          }
          .slider-section .lead {
            font-size: 0.9rem;
            margin-bottom: 20px;
            padding: 0 10px;
          }
          .slider-item {
            flex: 0 0 45%; /* Smaller width on mobile */
            padding: 0 5px;
            max-width: 280px;
          }
          .slider-container {
            width: 444.44%; /* Adjusted for smaller width */
          }
          .slider-card {
            height: 140px;
            border-radius: 8px;
            box-shadow: 0 3px 10px rgba(0,0,0,0.08);
          }
        }

        /* Reviews Section Styles */
        .reviews-section {
          padding: 80px 0 20px;
          background: #fff;
        }

        .reviews-section .section-title {
          font-size: 2.5rem;
          margin-bottom: 15px;
        }

        .reviews-section .lead {
          font-size: 1.1rem;
          margin-bottom: 50px;
        }

        .reviews-section .section-title img {
          height: 60px;
          border-radius: 8px;
          margin-left: 10px;
          vertical-align: middle;
        }

        .review-card {
          background: #f4f7fa;
          padding: 30px;
          border-radius: 20px;
          height: 100%;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
        }

        .review-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.05);
          background: #fff;
        }

        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
          gap: 15px;
        }

        .review-author {
          font-weight: 700;
          color: #3f4d67;
          font-size: 1.1rem;
          margin-bottom: 0;
        }

        .review-header-left {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
        }

        .country-flag {
          width: 24px;
          height: 18px;
          object-fit: cover;
          border-radius: 2px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          flex-shrink: 0;
        }

        .project-country-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 15px;
        }

        .project-country-badge .country-flag {
          width: 50px;
          height: 35px;
          border-radius: 4px;
        }

        .review-nationality {
          font-size: 0.85rem;
          color: #1dc4e9;
          font-weight: 600;
          text-transform: uppercase;
        }

        .star-rating {
          color: #f1c40f;
          font-size: 0.9rem;
          flex-shrink: 0;
          white-space: nowrap;
        }

        .review-feedback {
          color: #6c757d;
          font-size: 0.95rem;
          line-height: 1.6;
          font-style: italic;
          flex-grow: 1;
        }

        @media (max-width: 991px) {
          .reviews-section {
            padding: 60px 0 20px;
          }
          .reviews-section .section-title {
            font-size: 2rem;
            margin-bottom: 12px;
          }
          .reviews-section .section-title img {
            height: 45px;
            margin-left: 8px;
          }
          .reviews-section .lead {
            font-size: 1rem;
            margin-bottom: 40px;
          }
          .review-card {
            margin-bottom: 30px;
            padding: 25px;
            border-radius: 15px;
          }
          .review-header {
            margin-bottom: 18px;
            gap: 12px;
          }
          .review-author {
            font-size: 1rem;
          }
          .review-feedback {
            font-size: 0.9rem;
            line-height: 1.6;
          }
        }

        @media (max-width: 767px) {
          .reviews-section {
            padding: 50px 0 20px;
          }
          .reviews-section .section-title {
            font-size: 1.75rem;
            margin-bottom: 10px;
          }
          .reviews-section .section-title img {
            height: 40px;
            margin-left: 6px;
            border-radius: 6px;
          }
          .reviews-section .lead {
            font-size: 0.95rem;
            margin-bottom: 35px;
            padding: 0 15px;
          }
          .review-card {
            margin-bottom: 25px;
            padding: 20px;
            border-radius: 12px;
          }
          .review-header {
            flex-direction: column;
            align-items: flex-start;
            margin-bottom: 15px;
            gap: 10px;
          }
          .review-header-left {
            width: 100%;
          }
          .star-rating {
            align-self: flex-start;
            font-size: 0.85rem;
          }
          .review-author {
            font-size: 0.95rem;
          }
          .review-nationality {
            font-size: 0.8rem;
          }
          .country-flag {
            width: 22px;
            height: 16px;
          }
          .review-feedback {
            font-size: 0.9rem;
            line-height: 1.6;
          }
        }

        @media (max-width: 575px) {
          .reviews-section {
            padding: 40px 0 20px;
          }
          .reviews-section .section-title {
            font-size: 1.5rem;
            margin-bottom: 8px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
          }
          .reviews-section .section-title img {
            height: 35px;
            margin-left: 0;
            border-radius: 5px;
          }
          .reviews-section .lead {
            font-size: 0.9rem;
            margin-bottom: 30px;
            padding: 0 10px;
          }
          .review-card {
            margin-bottom: 20px;
            padding: 18px;
            border-radius: 10px;
          }
          .review-header {
            margin-bottom: 12px;
            gap: 8px;
          }
          .review-header-left {
            gap: 10px;
          }
          .review-author {
            font-size: 0.9rem;
          }
          .review-nationality {
            font-size: 0.75rem;
          }
          .country-flag {
            width: 20px;
            height: 15px;
          }
          .star-rating {
            font-size: 0.8rem;
          }
          .review-feedback {
            font-size: 0.85rem;
            line-height: 1.5;
          }
        }

        @media (max-width: 991px) {
          .project-item {
            margin-bottom: 60px;
          }
          .project-content {
            padding: 30px 0 0;
            text-align: center;
            align-items: center;
          }
          .project-title {
            font-size: 1.75rem;
          }
        }

        /* Stats Section Styles */
        .stats-section {
          padding: 100px 0 20px;
          background: #f4f7fa;
        }

        .stat-card {
          background: #fff;
          padding: 25px;
          border-radius: 4px;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          height: 100%;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
        }

        .stat-card:hover {
          box-shadow: 0 10px 20px rgba(0,0,0,0.05);
          transform: translateY(-5px);
        }

        .stat-icon-wrapper {
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 25px;
          flex-shrink: 0;
        }

        .stat-icon {
          width: 45px;
          height: 45px;
          stroke-width: 1.5;
          fill: none;
        }

        .stat-content {
          text-align: left;
        }

        .stat-number {
          font-size: 2.8rem;
          font-weight: 300;
          color: #333;
          line-height: 1.1;
          margin-bottom: 5px;
        }

        .stat-label {
          font-size: 0.9rem;
          font-weight: 600;
          color: #8893a7;
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }

        .icon-blue { stroke: #0088ff; }
        .icon-teal { stroke: #00d2aa; }
        .icon-purple { stroke: #a389d4; }
        .icon-orange { stroke: #f4ab55; }

        @media (max-width: 991px) {
          .stats-section {
            padding: 80px 0 20px;
          }
          .stat-card {
            padding: 20px;
          }
          .stat-icon-wrapper {
            width: 55px;
            height: 55px;
            margin-right: 20px;
          }
          .stat-icon {
            width: 40px;
            height: 40px;
          }
          .stat-number {
            font-size: 2.4rem;
          }
          .stat-label {
            font-size: 0.85rem;
          }
        }

        @media (max-width: 767px) {
          .stats-section {
            padding: 60px 0 20px;
          }
          .stat-card {
            padding: 18px;
            flex-direction: column;
            text-align: center;
          }
          .stat-icon-wrapper {
            width: 50px;
            height: 50px;
            margin-right: 0;
            margin-bottom: 15px;
          }
          .stat-icon {
            width: 35px;
            height: 35px;
          }
          .stat-content {
            text-align: center;
          }
          .stat-number {
            font-size: 2.2rem;
          }
          .stat-label {
            font-size: 0.8rem;
            letter-spacing: 0.5px;
          }
        }

        @media (max-width: 575px) {
          .stats-section {
            padding: 50px 0 20px;
          }
          .stat-card {
            padding: 15px;
          }
          .stat-icon-wrapper {
            width: 45px;
            height: 45px;
            margin-bottom: 12px;
          }
          .stat-icon {
            width: 30px;
            height: 30px;
          }
          .stat-number {
            font-size: 1.8rem;
            margin-bottom: 3px;
          }
          .stat-label {
            font-size: 0.75rem;
            letter-spacing: 0.3px;
          }
        }

        /* Thank You Section Styles */
        .thank-you-section {
          padding: 20px 0 100px;
          background: #fff;
          text-align: center;
          perspective: 1000px;
          position: relative;
          overflow: hidden;
        }

        .flower-shower {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .flower {
          position: absolute;
          top: -50px;
          font-size: 24px;
          user-select: none;
          animation: fall linear infinite;
          opacity: 0;
        }

        @keyframes fall {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(1000px) translateX(100px) rotate(360deg);
            opacity: 0;
          }
        }

        .thank-you-card {
          max-width: 800px;
          margin: 0 auto;
          padding: 40px;
          border-radius: 20px;
          background: #f4f7fa;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          transform-style: preserve-3d;
        }

        .thank-you-card:hover {
          transform: rotateX(5deg) rotateY(5deg) scale(1.02);
          box-shadow: -10px 20px 40px rgba(0,0,0,0.1);
        }

        .thank-you-img {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 30px;
          border: 8px solid #fff;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
          transform: translateZ(50px);
          transition: transform 0.6s ease;
        }

        .thank-you-card:hover .thank-you-img {
          transform: translateZ(80px) scale(1.1);
        }

        .thank-you-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #3f4d67;
          margin-bottom: 20px;
          transform: translateZ(30px);
        }

        .thank-you-message {
          font-size: 1.2rem;
          color: #6c757d;
          line-height: 1.8;
          margin-bottom: 0;
          transform: translateZ(20px);
        }

        @media (max-width: 991px) {
          .thank-you-section {
            padding: 20px 0 80px;
          }
          .thank-you-card {
            max-width: 90%;
            padding: 35px;
            border-radius: 18px;
          }
          .thank-you-img {
            width: 180px;
            height: 180px;
            margin-bottom: 25px;
            border-width: 7px;
          }
          .thank-you-title {
            font-size: 2.2rem;
            margin-bottom: 18px;
          }
          .thank-you-message {
            font-size: 1.1rem;
            line-height: 1.7;
          }
          .flower {
            font-size: 20px;
          }
        }

        @media (max-width: 767px) {
          .thank-you-section {
            padding: 20px 0 60px;
          }
          .thank-you-card {
            max-width: 95%;
            padding: 30px 25px;
            border-radius: 15px;
          }
          .thank-you-card:hover {
            transform: rotateX(3deg) rotateY(3deg) scale(1.01);
          }
          .thank-you-img {
            width: 150px;
            height: 150px;
            margin-bottom: 20px;
            border-width: 6px;
          }
          .thank-you-card:hover .thank-you-img {
            transform: translateZ(60px) scale(1.08);
          }
          .thank-you-title {
            font-size: 1.9rem;
            margin-bottom: 15px;
          }
          .thank-you-message {
            font-size: 1rem;
            line-height: 1.7;
            padding: 0 10px;
          }
          .flower {
            font-size: 18px;
          }
        }

        @media (max-width: 575px) {
          .thank-you-section {
            padding: 15px 0 50px;
          }
          .thank-you-card {
            max-width: 100%;
            padding: 25px 20px;
            border-radius: 12px;
            margin: 0 15px;
          }
          .thank-you-card:hover {
            transform: rotateX(2deg) rotateY(2deg) scale(1.01);
          }
          .thank-you-img {
            width: 120px;
            height: 120px;
            margin-bottom: 18px;
            border-width: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          }
          .thank-you-card:hover .thank-you-img {
            transform: translateZ(50px) scale(1.05);
          }
          .thank-you-title {
            font-size: 1.6rem;
            margin-bottom: 12px;
          }
          .thank-you-message {
            font-size: 0.95rem;
            line-height: 1.6;
            padding: 0 5px;
          }
          .flower {
            font-size: 16px;
          }
          @keyframes fall {
            0% {
              transform: translateY(0) translateX(0) rotate(0deg);
              opacity: 0;
            }
            10% {
              opacity: 1;
            }
            90% {
              opacity: 1;
            }
            100% {
              transform: translateY(800px) translateX(80px) rotate(360deg);
              opacity: 0;
            }
          }
        }

        /* Skills Section Styles */
        .skills-section {
          padding: 20px 0 80px;
          background: #fff;
          text-align: center;
        }

        .skill-category-title {
          font-size: 2rem;
          font-weight: 700;
          color: #3f4d67;
          margin-bottom: 20px;
        }

        .skill-icons-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 5px;
          margin-bottom: 20px;
          justify-items: center;
          align-items: center;
        }

        .skill-icon-box {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease;
        }

        .skill-icon-box:hover {
          transform: scale(1.1);
        }

        .skill-icon-img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .skill-description {
          font-size: 1rem;
          color: #6c757d;
          line-height: 1.6;
          max-width: 280px;
          margin: 0 auto;
        }

        @media (max-width: 991px) {
          .skills-section {
            padding: 20px 0 60px;
          }
          .skill-category-title {
            margin-top: 40px;
            font-size: 1.75rem;
          }
          .skill-icon-box {
            width: 70px;
            height: 70px;
          }
          .skill-description {
            font-size: 0.95rem;
            max-width: 250px;
          }
        }

        @media (max-width: 767px) {
          .skills-section {
            padding: 20px 0 50px;
          }
          .skill-category-title {
            font-size: 1.5rem;
            margin-bottom: 15px;
          }
          .skill-icons-grid {
            gap: 8px;
            margin-bottom: 15px;
          }
          .skill-icon-box {
            width: 60px;
            height: 60px;
          }
          .skill-description {
            font-size: 0.9rem;
            max-width: 100%;
            padding: 0 15px;
          }
        }

        @media (max-width: 575px) {
          .skills-section {
            padding: 20px 0 40px;
          }
          .skill-category-title {
            font-size: 1.25rem;
            margin-top: 30px;
            margin-bottom: 12px;
          }
          .skill-icons-grid {
            gap: 10px;
            margin-bottom: 12px;
          }
          .skill-icon-box {
            width: 50px;
            height: 50px;
          }
          .skill-description {
            font-size: 0.85rem;
            line-height: 1.5;
          }
        }

        /* Footer Styles */
        .portfolio-footer {
          padding: 25px 0;
          background: #1a202c;
          border-top: 4px solid transparent;
          border-image: linear-gradient(to right, #1dc4e9, #a389d4);
          border-image-slice: 1;
          text-align: center;
          color: #fff;
        }

        .footer-logo {
          font-weight: 800;
          font-size: 1.25rem;
          margin-bottom: 8px;
          display: block;
          background: linear-gradient(to right, #1dc4e9, #a389d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 1px;
        }

        .footer-copyright {
          color: #a0aec0;
          font-size: 0.85rem;
          margin-bottom: 0;
          font-weight: 500;
        }

        @media (max-width: 767px) {
          .portfolio-footer {
            padding: 20px 0;
          }
          .footer-logo {
            font-size: 1.1rem;
            margin-bottom: 6px;
          }
          .footer-copyright {
            font-size: 0.8rem;
          }
        }

        @media (max-width: 575px) {
          .portfolio-footer {
            padding: 15px 0;
          }
          .footer-logo {
            font-size: 1rem;
            margin-bottom: 5px;
          }
          .footer-copyright {
            font-size: 0.75rem;
          }
        }

        /* Cursor Swirl Effect */
        .cursor-follower {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 10000;
        }

        .swirl-petal {
          position: absolute;
          width: 12px;
          height: 12px;
          border-radius: 50% 0 50% 50%;
          opacity: 0.7;
          transition: all 0.1s ease-out;
          animation: rotatePetal 4s infinite linear;
        }

        .smoke-particle {
          position: absolute;
          width: 40px;
          height: 40px;
          background: radial-gradient(circle, rgba(255, 0, 0, 0.4) 0%, rgba(255, 0, 0, 0) 70%);
          border-radius: 50%;
          filter: blur(8px);
          pointer-events: none;
          animation: smokeFade 2s ease-out forwards;
        }

        @keyframes smokeFade {
          0% { transform: scale(0.5) translate(0, 0); opacity: 0.6; }
          100% { transform: scale(2) translate(var(--drift-x), var(--drift-y)); opacity: 0; }
        }

        @keyframes rotatePetal {
          from { transform: rotate(var(--rotation)) translateY(20px) rotate(0deg); }
          to { transform: rotate(calc(var(--rotation) + 360deg)) translateY(20px) rotate(-360deg); }
        }

        /* Click Wave Effect */
        .ripple {
          position: fixed;
          border: 2px solid #1dc4e9;
          border-radius: 50%;
          transform: translate(-50%, -50%) scale(0);
          animation: rippleEffect 1.2s cubic-bezier(0, 0.5, 0.5, 1) forwards;
          pointer-events: none;
          z-index: 9999;
        }

        .ripple-ring-1 { border-color: #1dc4e9; animation-delay: 0s; }
        .ripple-ring-2 { border-color: #f4ab55; animation-delay: 0.4s; border-width: 0.5px; }

        @keyframes rippleEffect {
          0% {
            width: 0;
            height: 0;
            opacity: 0.8;
          }
          100% {
            width: 300px;
            height: 300px;
            transform: translate(-50%, -50%) scale(2.5);
            opacity: 0;
          }
        }
      `}</style>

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
