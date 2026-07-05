"use client";
import React, { useEffect, useState } from "react";
import {
  FaArrowUp,
  FaCode,
  FaEnvelope,
  FaGithub,
  FaHeart,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaTwitter,
} from "react-icons/fa";

function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const socialLinks = [
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/harsh-prajapati-4a622425b/",
      name: "LinkedIn",
    },
    {
      icon: FaGithub,
      href: "https://github.com/HarshPrajapati25/",
      name: "GitHub",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/harsh_prajapati_",
      name: "Instagram",
    },
    {
      icon: FaTwitter,
      href: "https://x.com/HarshP2583",
      name: "Twitter",
    },
  ];

  const highlights = [
    "2.5+ years in production engineering",
    "FinTech, AI, and Healthcare systems",
    "Node.js, Python, PostgreSQL, Redis, RabbitMQ, AWS",
    "Focused on APIs, reliability, and performance",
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
          inset: 0;
          background:
            radial-gradient(circle at 20% 20%, rgba(255, 165, 0, 0.1), transparent 45%),
            radial-gradient(circle at 80% 80%, rgba(138, 43, 226, 0.08), transparent 45%);
        }

        .footer-content {
          position: relative;
          z-index: 1;
          max-width: 1180px;
          margin: 0 auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.45fr 1fr 1fr;
          gap: 28px;
          align-items: start;
        }

        .footer-card {
          background: rgba(8, 8, 12, 0.46);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 24px;
          padding: 32px;
          backdrop-filter: blur(12px);
          min-height: 100%;
        }

        .brand-name {
          font-size: 2.15rem;
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          background: linear-gradient(135deg, #ffa500, #ff6347);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 18px;
        }

        .section-title {
          font-size: 1.2rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #fff3df;
          margin-bottom: 22px;
        }

        .about-text {
          color: #c6c6cf;
          line-height: 1.9;
          max-width: 34ch;
          margin-bottom: 26px;
        }

        .social-links {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }

        .social-link {
          width: 48px;
          height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          color: #fff;
          text-decoration: none;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          transition: transform 0.3s ease, border-color 0.3s ease,
            color 0.3s ease;
        }

        .social-link:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 165, 0, 0.45);
          color: #ffa500;
        }

        .footer-stack {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          min-height: 40px;
          color: #c6c6cf;
          line-height: 1.7;
          text-decoration: none;
          transition: transform 0.25s ease, color 0.25s ease;
        }

        .footer-item:hover {
          transform: translateX(4px);
          color: #fff;
        }

        .marker {
          color: #ffa500;
          min-width: 18px;
          margin-top: 2px;
          font-weight: 700;
        }

        .footer-bottom {
          margin-top: 36px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding: 22px 0 0;
          text-align: center;
          color: #9f9faa;
          line-height: 1.8;
        }

        .heart-icon {
          color: #ff5a67;
          margin: 0 5px;
        }

        .scroll-to-top {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 60px;
          height: 60px;
          border: none;
          border-radius: 50%;
          color: #111;
          background: linear-gradient(135deg, #ffa500, #ff6347);
          box-shadow: 0 10px 30px rgba(255, 165, 0, 0.3);
          cursor: pointer;
          z-index: 1000;
          opacity: ${showScrollTop ? "1" : "0"};
          transform: ${showScrollTop ? "translateY(0)" : "translateY(100px)"};
          transition: all 0.35s ease;
        }

        .scroll-to-top:hover {
          transform: translateY(-6px);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }

          .footer-card:first-child {
            grid-column: span 2;
          }
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }

          .footer-card:first-child {
            grid-column: span 1;
          }

          .footer-card {
            padding: 26px;
          }

          .social-links {
            justify-content: flex-start;
          }

          .scroll-to-top {
            bottom: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
          }
        }
      `}</style>

      <footer className="footer-bg py-16 relative">
        <div className="footer-content px-6">
          <div className="footer-grid">
            <div className="footer-card">
              <div className="brand-name">HarshP</div>
              <p className="about-text">
                Backend Engineer with 2.5+ years of experience building
                production systems across FinTech, AI, and Healthcare with
                Node.js, Python, PostgreSQL, Redis, RabbitMQ, and AWS.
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

            <div className="footer-card">
              <h3 className="section-title">Core Focus</h3>
              <div className="footer-stack">
                {highlights.map((item, index) => (
                  <div key={index} className="footer-item">
                    <span className="marker">{"->"}</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="footer-card">
              <h3 className="section-title">Get In Touch</h3>
              <div className="footer-stack">
                <div className="footer-item">
                  <FaMapMarkerAlt className="marker" />
                  <span>Ahmedabad, India</span>
                </div>
                {/* <div className="footer-item">
                  <FaPhoneAlt className="marker" />
                  <span>+91 9157783225</span>
                </div> */}
                <div className="footer-item">
                  <FaEnvelope className="marker" />
                  <span>harshp2583@gmail.com</span>
                </div>
                <div className="footer-item">
                  <FaLinkedin className="marker" />
                  <span>linkedin.com/in/harsh-prajapati-4a622425b</span>
                </div>
                <div className="footer-item">
                  <FaGithub className="marker" />
                  <span>github.com/HarshPrajapati25</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            Copyright 2025 All rights reserved | Built with
            <FaHeart className="heart-icon" />
            by <span style={{ color: "#ffa500", fontWeight: 600 }}>Harsh Prajapati</span>
          </div>
        </div>

        <button
          className="scroll-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </button>
      </footer>
    </>
  );
}

export default Footer;
