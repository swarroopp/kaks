import React, { useState, useEffect } from 'react';
import { Star, Rocket, Globe, Users, Calendar, Mail, ChevronDown, ArrowRight, Telescope, Satellite } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css'
import CustomCursor from './CustomCursor';
import HeroTitle from './HeroTitle';
const KaksyaSastraWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'events', 'team', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navigate = useNavigate();

  const handleNavigation = (path) => {
    if (path === 'team') {
      navigate('/team');
    } else {
      const element = document.getElementById(path);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Rocket },
    { id: 'about', label: 'About', icon: Star },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'contact', label: 'Blog', icon: Mail }
  ];

  return (
    <div className="app">
      <CustomCursor />
      {/* Enhanced Dynamic Island Navigation */}
      <nav className={`dynamic-island ${scrollY > 50 ? 'scrolled' : ''}`}>
        <div className="nav-content">
          {/* Desktop Navigation */}
          <div className="nav-desktop">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                >
                  <Icon className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                  {activeSection === item.id && <div className="nav-indicator" />}
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button className="mobile-menu-btn" onClick={toggleMenu}>
            <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`mobile-nav-item ${activeSection === item.id ? 'active' : ''}`}
              >
                <Icon className="mobile-nav-icon" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <div className="stars-layer"></div>
          <div className="nebula-layer"></div>
        </div>

        <div className="hero-content">
          <div className="hero-badge">
            <Satellite className="badge-icon" />
            <span>Space Exploration Club</span>
          </div>

          <div className="hero-text">
            <HeroTitle />
            
            <div className="hero-subtitle">
              <span className="college-name">VNR VJIET</span>
              <div className="divider"></div>
              <span className="tagline">Exploring Beyond Horizons</span>
            </div>

            <p className="hero-description">
              Where curiosity meets cosmos. Join us in unraveling the mysteries of the universe, 
              from stellar formations to cutting-edge space technology.
            </p>

            <div className="hero-actions">
              <button className="btn-primary" onClick={() => handleNavigation('about')}>
                <span>Discover More</span>
                <ArrowRight className="btn-icon" />
              </button>
              
              <button className="btn-secondary" onClick={() => handleNavigation('events')}>
                <Telescope className="btn-icon" />
                <span>View Events</span>
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Active Members</div>
              </div>
              <div className="stat">
                <div className="stat-number">5+</div>
                <div className="stat-label">Events Organized</div>
              </div>
              <div className="stat">
                <div className="stat-number">7+</div>
                <div className="stat-label">Years Active</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="floating-elements">
              <div className="floating-item item-1">
                <Star className="floating-icon" />
              </div>
              <div className="floating-item item-2">
                <Globe className="floating-icon" />
              </div>
              <div className="floating-item item-3">
                <Rocket className="floating-icon" />
              </div>
              <div className="floating-item item-4">
                <Satellite className="floating-icon" />
              </div>
              <div className="floating-item item-5">
                <Telescope className="floating-icon" />
              </div>
            </div>
          </div>
        </div>

        <div className="scroll-indicator" onClick={() => handleNavigation('about')}>
          <div className="scroll-text">Scroll to explore</div>
          <ChevronDown className="scroll-arrow" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About Kaksya Sastra</h2>
              <div className="about-description">
                <p className="main-text">
                  We are a passionate community of space enthusiasts, astronomers, and dreamers 
                  dedicated to exploring the wonders of the universe.
                </p>
                
                <div className="about-features">
                  <div className="feature-item">
                    <Rocket className="feature-icon" />
                    <span>Exploring cosmic frontiers through cutting-edge space technology</span>
                  </div>
                  
                  <div className="feature-item">
                    <Star className="feature-icon" />
                    <span>Studying celestial objects and astronomical phenomena</span>
                  </div>
                  {/* Add span for  */}
                  <div className="feature-item">
                    <Users className="feature-icon" />
                    <span>Building a community of space enthusiasts and future scientists</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="about-video">
              <div className="video-placeholder">
                <div className="video-overlay">
                  <Rocket className="placeholder-icon" />
                  <span>Video Coming Soon</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="section events-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Upcoming Events</h2>
            <p className="section-subtitle">Join us for exciting events that bring the cosmos closer to you</p>
          </div>

          <div className="events-grid">
            <div className="event-card">
              <div className="event-icon">
                <Calendar />
              </div>
              <h3>Stargazing Night</h3>
              <p className="event-time">Every Friday, 8:00 PM</p>
              <p>Join us for weekly stargazing sessions where we explore constellations, planets, and deep-sky objects through our telescopes.</p>
            </div>

            <div className="event-card">
              <div className="event-icon">
                <Rocket />
              </div>
              <h3>Space Tech Workshop</h3>
              <p className="event-time">Monthly Sessions</p>
              <p>Hands-on workshops covering satellite technology, space missions, and the latest developments in space exploration.</p>
            </div>

            <div className="event-card">
              <div className="event-icon">
                <Globe />
              </div>
              <h3>Astrophotography Contest</h3>
              <p className="event-time">Quarterly Competition</p>
              <p>Capture the beauty of the night sky and compete with fellow members in our astrophotography challenges.</p>
            </div>

            <div className="event-card">
              <div className="event-icon">
                <Star />
              </div>
              <h3>Guest Lectures</h3>
              <p className="event-time">Special Events</p>
              <p>Exclusive talks by renowned astronomers, space scientists, and industry experts sharing their knowledge and experiences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">BLOGS</h2>
            <p className="section-subtitle">Latest news and updates from the world of astronomy</p>
          </div>

          <div className="contact-content">
            <div className="contact-info">
              <h3>Get In Touch</h3>
              <div className="contact-item">
                <Mail className="contact-icon" />
                <span>kaksyasastra@vnrvjiet.in</span>
              </div>
              <div className="contact-item">
                <Globe className="contact-icon" />
                <span>VNR VJIET Campus, Hyderabad</span>
              </div>
              <div className="contact-item">
                <Calendar className="contact-icon" />
                <span>Weekly meetings every _-_-_-_</span>
              </div>
              {/*hello the json is not defined, if you are seeing this please define the json */}
            </div>

            <div className="contact-form">
              <h3>Join Our Community</h3>
              <p>Whether you're a beginner fascinated by the night sky or an experienced astronomer, everyone is welcome in our cosmic family.</p>
              <button className="btn-join">Login</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <Rocket className="footer-icon" />
              <div>
                <h3>Kaksya Sastra</h3>
                <p>Space Club | VNR VJIET</p>
              </div>
            </div>
            <p className="footer-text">
              © 2025 Kaksya Sastra Space Club. Exploring the universe, one star at a time.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default KaksyaSastraWebsite;