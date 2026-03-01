import React, { useState, useEffect } from 'react';

// Header Component
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-inner">
          <div className="logo animate-fadeInLeft">
            <img 
              src="/image/logo.jpeg" 
              alt="ITS Global Logo" 
              className="logo-img"
            />
            <span>ITS Global</span>
          </div>

          <nav className={`nav ${mobileOpen ? 'active' : ''}`}>
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="nav-link"
                style={{ animationDelay: `${0.1 * index}s` }}
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
    </header>
  );
};

// Hero Component
const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-shapes">
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="hero-shape hero-shape-3"></div>
      </div>

      <div className="container">
        <div className="hero-content">
          <div className="hero-badge animate-fadeInUp">
            🏗️ Premier Construction Company
          </div>

          <h1 className="animate-fadeInUp delay-200">
            Building Your <span>Dreams</span> Into Reality
          </h1>

          <p className="animate-fadeInUp delay-400">
            We are a leading construction company dedicated to delivering 
            excellence in every project. From concept to completion, we build 
            with precision, passion, and professionalism.
          </p>

          <div className="hero-buttons animate-fadeInUp delay-500">
            <a href="#contact" className="btn btn-primary">Get a Quote</a>
            <a href="#projects" className="btn btn-secondary">View Projects</a>
          </div>

          <div className="hero-stats animate-fadeInUp delay-600">
            <div className="hero-stat">
              <div className="hero-stat-number">500+</div>
              <div className="hero-stat-label">Projects Completed</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">25+</div>
              <div className="hero-stat-label">Years Experience</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-number">100%</div>
              <div className="hero-stat-label">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// About Component
const About = () => {
  const features = [
    { icon: '🎯', title: 'Quality Assurance' },
    { icon: '⏱️', title: 'Timely Delivery' },
    { icon: '👷', title: 'Expert Team' },
    { icon: '🛡️', title: 'Safety First' },
  ];

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image animate-fadeInLeft">
            <div className="about-image-main">
              <img 
                src="/image/WhatsApp Image 2026-03-01 at 11.11.25 AM (1).jpeg" 
                alt="Construction site" 
              />
            </div>
            <div className="about-image-badge animate-scaleIn delay-500">
              <span>25+</span>
              <p>Years of Excellence</p>
            </div>
          </div>

          <div className="about-content animate-fadeInRight">
            <div className="section-title" style={{ textAlign: 'left', marginBottom: '30px' }}>
              <span className="subtitle">About Us</span>
              <h2>Building Excellence Since 1999</h2>
            </div>
            <p>
              ITS Global is a premier construction company with over 25 years of 
              experience in delivering exceptional building solutions. We specialize 
              in residential, commercial, and industrial construction projects of 
              all sizes.
            </p>
            <p>
              Our commitment to quality, innovation, and client satisfaction has made 
              us one of the most trusted names in the construction industry.
            </p>

            <div className="about-features">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="about-feature animate-fadeInUp"
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="about-feature-icon">{feature.icon}</div>
                  <h4>{feature.title}</h4>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn btn-primary">Learn More</a>
          </div>
        </div>
      </div>
    </section>
  );
};

// Services Component
const Services = () => {
  const services = [
    {
      icon: '🏢',
      title: 'Commercial Construction',
      description: 'From office buildings to retail spaces, we deliver commercial projects that exceed expectations.',
      link: 'Learn More →',
    },
    {
      icon: '🏠',
      title: 'Residential Construction',
      description: 'Building dream homes with quality craftsmanship and attention to every detail.',
      link: 'Learn More →',
    },
    {
      icon: '🏭',
      title: 'Industrial Projects',
      description: 'Specialized construction for factories, warehouses, and industrial facilities.',
      link: 'Learn More →',
    },
    {
      icon: '🔧',
      title: 'Renovation & Restoration',
      description: 'Transforming existing structures with modern upgrades and careful restoration.',
      link: 'Learn More →',
    },
    {
      icon: '📐',
      title: 'Architecture & Design',
      description: 'Professional architectural services from concept design to final blueprints.',
      link: 'Learn More →',
    },
    {
      icon: '👷',
      title: 'Project Management',
      description: 'End-to-end project management ensuring timely delivery within budget.',
      link: 'Learn More →',
    },
  ];

  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-title animate-fadeInUp">
          <span className="subtitle">Our Services</span>
          <h2>What We Offer</h2>
          <p>We provide comprehensive construction services tailored to meet your unique needs and vision.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card animate-fadeInUp"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">{service.link}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Projects Component
const Projects = () => {
  const projects = [
    {
      category: 'Commercial',
      title: 'Modern Office Tower',
      image: '/image/WhatsApp Image 2026-03-01 at 11.11.25 AM (2).jpeg',
    },
    {
      category: 'Residential',
      title: 'Luxury Villa Complex',
      image: '/image/WhatsApp Image 2026-03-01 at 11.11.25 AM (3).jpeg',
    },
    {
      category: 'Industrial',
      title: 'Manufacturing Plant',
      image: '/image/WhatsApp Image 2026-03-01 at 11.11.25 AM (4).jpeg',
    },
    {
      category: 'Commercial',
      title: 'Shopping Mall',
      image: '/image/WhatsApp Image 2026-03-01 at 11.11.25 AM (5).jpeg',
    },
    {
      category: 'Residential',
      title: 'Apartment Complex',
      image: '/image/WhatsApp Image 2026-03-01 at 11.11.25 AM (6).jpeg',
    },
    {
      category: 'Infrastructure',
      title: 'Bridge Construction',
      image: '/image/WhatsApp Image 2026-03-01 at 11.11.25 AM (7).jpeg',
    },
  ];

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-title animate-fadeInUp">
          <span className="subtitle">Our Projects</span>
          <h2>Featured Work</h2>
          <p>Explore our portfolio of successful projects across various sectors.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card animate-scaleIn"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Carousel Component
const Testimonials = () => {
  const testimonials = [
    {
      text: "ITS Global transformed our vision into reality. Their professionalism and attention to detail exceeded all expectations. The team delivered our commercial building on time and the quality was outstanding. Highly recommended!",
      name: "Michael Johnson",
      position: "CEO, Johnson Enterprises",
      avatar: "M"
    },
    {
      text: "We were amazed by the craftsmanship and dedication of the ITS Global team. They turned our dream home into a masterpiece. The attention to every detail was incredible, and the communication throughout was excellent.",
      name: "Sarah Williams",
      position: "Property Developer",
      avatar: "S"
    },
    {
      text: "Working with ITS Global was the best decision we made for our construction project. They understood our requirements perfectly and delivered a building that exceeded all expectations. True professionals!",
      name: "David Chen",
      position: "Director, Chen Industries",
      avatar: "D"
    },
    {
      text: "The industrial facility they built for us is world-class. Their expertise in large-scale construction is evident in every detail. We've received numerous compliments from clients and partners.",
      name: "Robert Taylor",
      position: "CEO, Taylor Manufacturing",
      avatar: "R"
    },
    {
      text: "ITS Global renovated our office building and the results were the project ahead of phenomenal. They completed schedule and within budget. The new space has significantly improved our workflow.",
      name: "Jennifer Martinez",
      position: "Managing Director, TechCorp",
      avatar: "J"
    },
    {
      text: "From planning to execution, ITS Global demonstrated exceptional professionalism. Our residential complex is now the most sought-after property in the area. Thank you for our beautiful home!",
      name: "William Brown",
      position: "Real Estate Investor",
      avatar: "W"
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <div className="section-title animate-fadeInUp">
          <span className="subtitle">Testimonials</span>
          <h2>What Clients Say</h2>
          <p>Hear from our satisfied clients about their experience working with us.</p>
        </div>

        <div className="testimonial-carousel">
          <div className="testimonial-track">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-slide"
                style={{
                  transform: `translateX(${(index - currentIndex) * 100}%)`,
                  opacity: index === currentIndex ? 1 : 0,
                }}
              >
                <div className="testimonial-card">
                  <div className="testimonial-quote">"</div>
                  <p className="testimonial-text">{testimonial.text}</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">
                      {testimonial.avatar}
                    </div>
                    <div className="testimonial-info">
                      <h4>{testimonial.name}</h4>
                      <p>{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`testimonial-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA Component
const CTA = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content animate-scaleIn">
          <h2>Ready to Start Your Project?</h2>
          <p>Let's discuss your construction needs and bring your vision to life.</p>
          <a href="#contact" className="btn">Get a Free Quote</a>
        </div>
      </div>
    </section>
  );
};

// Contact Component
const Contact = () => {
  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Us',
      details: '123 Construction Ave, Building City, State 12345',
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: '+1 (555) 123-4567\n+1 (555) 987-6543',
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: 'info@itsglobal.com\nsupport@itsglobal.com',
    },
  ];

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info animate-fadeInLeft">
            <div className="section-title" style={{ textAlign: 'left' }}>
              <span className="subtitle">Contact Us</span>
              <h2>Get In Touch</h2>
            </div>
            <p>
              Have a project in mind? We'd love to hear from you. Send us a message 
              and we'll respond as soon as possible.
            </p>

            <div className="contact-items">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="contact-item animate-fadeInUp"
                  style={{ animationDelay: `${0.1 * index}s` }}
                >
                  <div className="contact-icon">{item.icon}</div>
                  <div className="contact-details">
                    <h4>{item.title}</h4>
                    <p>{item.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-form animate-fadeInRight">
            <form>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Enter your name" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter your phone" />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea placeholder="Tell us about your project"></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    { name: 'Commercial Construction', href: '#' },
    { name: 'Residential Construction', href: '#' },
    { name: 'Industrial Projects', href: '#' },
    { name: 'Renovation', href: '#' },
    { name: 'Architecture', href: '#' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo" style={{ color: 'var(--white)' }}>
              <img 
                src="/image/logo.jpeg" 
                alt="ITS Global Logo" 
                className="logo-img"
                style={{ width: '50px', height: '50px', borderRadius: '10px' }}
              />
              <span style={{ marginLeft: '10px' }}>ITS Global</span>
            </div>
            <p>
              ITS Global is a premier construction company dedicated to building 
              quality structures that stand the test of time. Our commitment to 
              excellence has made us a trusted name in the industry.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Twitter">t</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="Instagram">ig</a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href}>{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <ul className="footer-links">
              {services.map((service, index) => (
                <li key={index}>
                  <a href={service.href}>{service.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4>Newsletter</h4>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>
              Subscribe to our newsletter for updates and construction tips.
            </p>
            <form style={{ display: 'flex', gap: '10px' }}>
              <input
                type="email"
                placeholder="Your email"
                style={{
                  padding: '12px 15px',
                  borderRadius: '8px',
                  border: 'none',
                  flex: 1,
                  fontFamily: 'Poppins, sans-serif',
                }}
              />
              <button
                type="submit"
                style={{
                  padding: '12px 20px',
                  borderRadius: '8px',
                  border: 'none',
                  background: 'var(--primary)',
                  color: 'var(--white)',
                  cursor: 'pointer',
                  fontWeight: '600',
                }}
              >
                →
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} ITS Global. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-fadeInUp, .animate-fadeInLeft, .animate-fadeInRight, .animate-scaleIn');
    animatedElements.forEach(el => observer.observe(el));

    return () => {
      animatedElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
