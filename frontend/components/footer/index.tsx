"use client"
import React, { useState, useEffect } from "react";
import { 
  FaTwitter, 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt, 
  FaPhoneAlt, 
  FaEnvelope,
  FaArrowUp,
  FaHeart,
  FaCode,
  FaRocket,
  FaPalette,
  FaDatabase,
  FaChartLine
} from "react-icons/fa";

function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    const handleMouseMove = (e:any) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/harsh-prajapati-4a622425b/", color: "#0077b5", name: "LinkedIn" },
    { icon: FaGithub, href: "https://github.com/HarshPrajapati25/", color: "#333", name: "GitHub" },
    { icon: FaInstagram, href: "https://www.instagram.com", color: "#e1306c", name: "Instagram" },
    { icon: FaTwitter, href: "https://x.com/HarshP2583", color: "#1da1f2", name: "Twitter" },
  ];

  const navigationLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    { name: "Web Design", icon: FaPalette },
    { name: "Web Development", icon: FaCode },
    { name: "Machine Learning", icon: FaRocket },
    { name: "Data Analysis", icon: FaChartLine },
    { name: "Database Design", icon: FaDatabase },
  ];

  return (
    <>
      <style jsx>{`
        .footer-bg {
          background: linear-gradient(
            135deg,
            #0a0a0a 0%,
            #1a1a2e 50%,
            #16213e 100%
          );
          position: relative;
          overflow: hidden;
        }

        .footer-bg::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(
              circle at 20% 20%,
              rgba(255, 165, 0, 0.1) 0%,
              transparent 50%
            ),
            radial-gradient(
              circle at 80% 80%,
              rgba(138, 43, 226, 0.1) 0%,
              transparent 50%
            );
        }

        .footer-content {
          position: relative;
          z-index: 10;
        }

        .footer-section {
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 30px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .footer-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(255, 165, 0, 0.02),
            rgba(138, 43, 226, 0.02)
          );
          border-radius: 20px;
          pointer-events: none;
        }

        .footer-section:hover {
          border-color: rgba(255, 165, 0, 0.3);
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .section-title {
          background: linear-gradient(135deg, #ffffff 0%, #ffa500 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .about-text {
          color: #b0b0b0;
          line-height: 1.7;
          margin-bottom: 25px;
        }

        .social-links {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }

        .social-link {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-decoration: none;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
        }

        .social-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .social-link:hover {
          transform: translateY(-5px) scale(1.1);
          border-color: rgba(255, 165, 0, 0.5);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
          color: #ffa500;
        }

        .social-link:hover::before {
          opacity: 1;
        }

        .nav-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .nav-link {
          display: flex;
          align-items: center;
          color: #b0b0b0;
          text-decoration: none;
          padding: 8px 0;
          transition: all 0.3s ease;
          position: relative;
          font-weight: 500;
        }

        .nav-link::before {
          content: '→';
          color: #ffa500;
          margin-right: 12px;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          color: #ffa500;
          transform: translateX(10px);
        }

        .nav-link:hover::before {
          transform: translateX(5px);
        }

        .service-item {
          display: flex;
          align-items: center;
          color: #b0b0b0;
          padding: 8px 0;
          transition: all 0.3s ease;
          position: relative;
        }

        .service-icon {
          color: #ffa500;
          margin-right: 12px;
          transition: all 0.3s ease;
        }

        .service-item:hover {
          color: #ffa500;
          transform: translateX(5px);
        }

        .service-item:hover .service-icon {
          transform: scale(1.2);
        }

        .contact-item {
          display: flex;
          align-items: center;
          color: #b0b0b0;
          padding: 10px 0;
          transition: all 0.3s ease;
        }

        .contact-icon {
          color: #ffa500;
          margin-right: 15px;
          font-size: 1.1rem;
          transition: all 0.3s ease;
        }

        .contact-item:hover {
          color: white;
          transform: translateX(5px);
        }

        .contact-item:hover .contact-icon {
          transform: scale(1.2);
        }

        .footer-bottom {
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(20px);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 25px 0;
          margin-top: 50px;
          position: relative;
        }

        .footer-bottom::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            90deg,
            rgba(255, 165, 0, 0.05),
            rgba(138, 43, 226, 0.05),
            rgba(255, 165, 0, 0.05)
          );
        }

        .copyright-text {
          color: #888;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .heart-icon {
          color: #ff4757;
          margin: 0 5px;
          animation: heartbeat 2s ease-in-out infinite;
        }

        @keyframes heartbeat {
          0%, 50%, 100% {
            transform: scale(1);
          }
          25%, 75% {
            transform: scale(1.2);
          }
        }

        .scroll-to-top {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #ffa500, #ff6347);
          border: none;
          border-radius: 50%;
          color: black;
          font-size: 1.5rem;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          z-index: 1000;
          box-shadow: 0 10px 30px rgba(255, 165, 0, 0.3);
          opacity: ${showScrollTop ? '1' : '0'};
          transform: ${showScrollTop ? 'translateY(0)' : 'translateY(100px)'};
        }

        .scroll-to-top:hover {
          transform: translateY(-10px) scale(1.1);
          box-shadow: 0 20px 40px rgba(255, 165, 0, 0.4);
        }

        .floating-elements {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
          pointer-events: none;
        }

        .floating-shape {
          position: absolute;
          opacity: 0.05;
          animation: float 20s ease-in-out infinite;
        }

        .floating-shape:nth-child(1) {
          top: 10%;
          left: 10%;
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #ffa500, #ff6347);
          border-radius: 50%;
          animation-delay: 0s;
        }

        .floating-shape:nth-child(2) {
          top: 60%;
          right: 15%;
          width: 100px;
          height: 60px;
          background: linear-gradient(45deg, #8a2be2, #4b0082);
          border-radius: 30px;
          animation-delay: 8s;
        }

        .floating-shape:nth-child(3) {
          bottom: 20%;
          left: 20%;
          width: 60px;
          height: 60px;
          background: linear-gradient(45deg, #ff4500, #ffa500);
          transform: rotate(45deg);
          animation-delay: 16s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-20px) rotate(2deg);
          }
          66% {
            transform: translateY(10px) rotate(-1deg);
          }
        }

        .brand-name {
          font-size: 2rem;
          font-weight: 900;
          background: linear-gradient(135deg, #ffa500, #ff6347);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 15px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .social-links {
            justify-content: center;
          }
          
          .scroll-to-top {
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            font-size: 1.2rem;
          }
        }
      `}</style>

      <footer className="footer-bg py-16 relative">
        {/* Floating background elements */}
        <div className="floating-elements">
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
        </div>

        <div className="footer-content max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 footer-grid">
            
            {/* About Section */}
            <div className="footer-section">
              <div className="brand-name">HarshP</div>
              <p className="about-text">
                Far far away, behind the word mountains, far from the countries 
                Vokalia and Consonantia, there live the passionate developers who 
                create amazing digital experiences.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation Links */}
            <div className="footer-section">
              <h3 className="section-title">Quick Links</h3>
              <ul className="nav-links">
                {navigationLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="nav-link">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h3 className="section-title">Services</h3>
              <div>
                {services.map((service, index) => (
                  <div key={index} className="service-item">
                    <service.icon className="service-icon" />
                    <span>{service.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h3 className="section-title">Get In Touch</h3>
              <div>
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>D-102 Shajand Sky,<br />Gandhinagar, Gujarat</span>
                </div>
                <div className="contact-item">
                  <FaPhoneAlt className="contact-icon" />
                  <span>+91 9157783225</span>
                </div>
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>harshp2583@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="max-w-7xl mx-auto px-6">
            <p className="copyright-text">
              Copyright ©2025 All rights reserved | This template is made with 
              <FaHeart className="heart-icon" />
              by <span style={{ color: '#ffa500', fontWeight: '600' }}>Harsh Prajapati</span>
            </p>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      </footer>
    </>
  );
}

export default Footer;