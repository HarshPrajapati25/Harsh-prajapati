"use client";
import React, { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaPaperPlane,
  FaCheckCircle,
  FaUser,
} from "react-icons/fa";

const ContactPage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeField, setActiveField] = useState("");
  const fullText = "Contact Me";

  useEffect(() => {
    const handleMouseMove = (e: any) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    let i = 0;
    const typeWriter = () => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
        setTimeout(typeWriter, 150);
      }
    };
    typeWriter();
  }, []);

  const contacts = [
    {
      title: "Address",
      detail: "D-102, Shajand Sky,\nGandhinagar, Gujarat, India",
      icon: FaMapMarkerAlt,
      color: "from-blue-500 to-purple-600",
      hoverColor: "rgba(59, 130, 246, 0.2)",
    },
    {
      title: "Phone",
      detail: "+91 9157783225",
      icon: FaPhone,
      color: "from-green-500 to-teal-600",
      hoverColor: "rgba(34, 197, 94, 0.2)",
    },
    {
      title: "Email",
      detail: "harshp2583@gmail.com",
      icon: FaEnvelope,
      color: "from-orange-500 to-red-600",
      hoverColor: "rgba(249, 115, 22, 0.2)",
    },
    {
      title: "Website",
      detail: "yoursite.com",
      icon: FaGlobe,
      color: "from-purple-500 to-pink-600",
      hoverColor: "rgba(168, 85, 247, 0.2)",
    },
  ];

  const handleInputChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/send-message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });

        setTimeout(() => {
          setIsSubmitted(false);
        }, 3000);
      } else {
        alert(data.error || "Failed to send message");
      }
    } catch (error) {
      console.error("Submit Error:", error);
      alert("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <style jsx>{`
        .contact-bg {
          background: linear-gradient(
            135deg,
            #0a0a0a 0%,
            #1a1a2e 50%,
            #16213e 100%
          );
          position: relative;
          overflow: hidden;
          min-height: 100vh;
        }

        .contact-bg::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(
              circle at 20% 80%,
              rgba(255, 165, 0, 0.1) 0%,
              transparent 50%
            ),
            radial-gradient(
              circle at 80% 20%,
              rgba(138, 43, 226, 0.1) 0%,
              transparent 50%
            );
        }

        .floating-cursor {
          position: fixed;
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #ffa500, #ff6347);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          opacity: 0.8;
          transition: all 0.1s ease;
        }

        .typing-animation {
          border-right: 3px solid #ffa500;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%,
          50% {
            border-color: transparent;
          }
          51%,
          100% {
            border-color: #ffa500;
          }
        }

        .glow-text {
          background: linear-gradient(135deg, #ffffff 0%, #ffa500 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 4px 8px rgba(255, 165, 0, 0.3));
        }

        .intro-text {
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 30px;
          max-width: 800px;
          margin: 0 auto 60px;
          text-align: center;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
          margin-bottom: 80px;
        }

        .contact-card {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 25px;
          padding: 40px 30px;
          text-align: center;
          transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .contact-card::before {
          content: "";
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
          border-radius: 25px;
          pointer-events: none;
          transition: all 0.3s ease;
        }

        .contact-card:hover {
          transform: translateY(-15px);
          border-color: rgba(255, 165, 0, 0.5);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4),
            0 0 50px rgba(255, 165, 0, 0.1);
        }

        .contact-card:hover::before {
          background: linear-gradient(
            135deg,
            rgba(255, 165, 0, 0.05),
            rgba(138, 43, 226, 0.05)
          );
        }

        .contact-icon {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 25px;
          font-size: 1.8rem;
          color: white;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #ffa500, #ff6347);
        }

        .contact-icon::before {
          content: "";
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          transform: rotate(45deg);
          animation: shimmer 2s linear infinite;
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%) translateY(-100%) rotate(45deg);
          }
          100% {
            transform: translateX(100%) translateY(100%) rotate(45deg);
          }
        }

        .contact-title {
          color: white;
          font-size: 1.3rem;
          font-weight: 700;
          text-transform: uppercase;
          margin-bottom: 15px;
          letter-spacing: 1px;
        }

        .contact-detail {
          color: #b0b0b0;
          font-size: 1rem;
          line-height: 1.6;
          white-space: pre-line;
        }

        .form-section {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 60px;
          align-items: start;
        }

        .profile-container {
          position: relative;
        }

        .profile-card {
          background: linear-gradient(
            135deg,
            #ffa500 0%,
            #ff6347 50%,
            #8a2be2 100%
          );
          border-radius: 30px;
          padding: 8px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(255, 165, 0, 0.3),
            0 0 100px rgba(138, 43, 226, 0.2);
          transition: all 0.6s ease;
        }

        .profile-card:hover {
          transform: scale(1.05) rotateY(10deg);
        }

        .profile-card::before {
          content: "";
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            45deg,
            transparent,
            rgba(255, 255, 255, 0.1),
            transparent
          );
          transform: rotate(45deg);
          animation: shimmer 3s linear infinite;
        }

        .profile-image {
          background: #000;
          border-radius: 22px;
          overflow: hidden;
          position: relative;
        }

        .contact-form {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 25px;
          padding: 40px;
          position: relative;
        }

        .contact-form::before {
          content: "";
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
          border-radius: 25px;
          pointer-events: none;
        }

        .form-group {
          margin-bottom: 25px;
          position: relative;
        }

        .form-input {
          width: 100%;
          padding: 18px 20px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          color: white;
          font-size: 1rem;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .form-input::placeholder {
          color: #888;
        }

        .form-input:focus {
          outline: none;
          border-color: #ffa500;
          background: rgba(255, 165, 0, 0.1);
          box-shadow: 0 0 20px rgba(255, 165, 0, 0.2);
        }

        .form-textarea {
          min-height: 120px;
          resize: vertical;
        }

        .submit-button {
          background: linear-gradient(135deg, #ffa500, #ff6347);
          color: #000;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          border: none;
          padding: 18px 40px;
          border-radius: 50px;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
          cursor: pointer;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          font-size: 1rem;
        }

        .submit-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
          );
          transition: left 0.6s;
        }

        .submit-button:hover::before {
          left: 100%;
        }

        .submit-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(255, 165, 0, 0.4);
        }

        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .success-message {
          background: rgba(34, 197, 94, 0.1);
          border: 1px solid rgba(34, 197, 94, 0.3);
          border-radius: 15px;
          padding: 20px;
          text-align: center;
          color: #22c55e;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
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
          opacity: 0.1;
          animation: float 18s ease-in-out infinite;
        }

        .floating-shape:nth-child(1) {
          top: 10%;
          left: 5%;
          width: 100px;
          height: 100px;
          background: linear-gradient(45deg, #ffa500, #ff6347);
          border-radius: 50%;
          animation-delay: 0s;
        }

        .floating-shape:nth-child(2) {
          top: 70%;
          right: 10%;
          width: 120px;
          height: 80px;
          background: linear-gradient(45deg, #8a2be2, #4b0082);
          border-radius: 40px;
          animation-delay: 6s;
        }

        .floating-shape:nth-child(3) {
          bottom: 20%;
          left: 15%;
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #ff4500, #ffa500);
          transform: rotate(45deg);
          animation-delay: 12s;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-30px) rotate(2deg);
          }
          66% {
            transform: translateY(15px) rotate(-1deg);
          }
        }

        .loading-spinner {
          width: 20px;
          height: 20px;
          border: 2px solid transparent;
          border-top: 2px solid currentColor;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 1024px) {
          .form-section {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .contact-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }

          .profile-card {
            max-width: 300px;
            margin: 0 auto;
          }
        }
      `}</style>

      <div className="contact-bg">
        {/* Custom cursor */}
        <div
          className="floating-cursor"
          style={{
            left: mousePosition.x - 10,
            top: mousePosition.y - 10,
          }}
        />

        {/* Floating background elements */}
        <div className="floating-elements">
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
        </div>

        <div className="relative z-10 pt-24 px-6 lg:px-16 py-16">
          <div className="max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-16">
              <h1 className="glow-text text-5xl lg:text-7xl font-black mb-6 typing-animation">
                {typedText}
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded mx-auto mb-8"></div>

              <div className="intro-text">
                <p className="text-gray-300 text-lg leading-relaxed">
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia. Let's connect and bring
                  your ideas to life!
                </p>
              </div>
            </div>

            {/* Contact Info Grid */}
            <div className="contact-grid">
              {contacts.map((contact, index) => (
                <div key={index} className="contact-card">
                  <div className="contact-icon">
                    <contact.icon />
                  </div>
                  <h3 className="contact-title">{contact.title}</h3>
                  <p className="contact-detail">{contact.detail}</p>
                </div>
              ))}
            </div>

            {/* Contact Form Section */}
            <div className="form-section">
              {/* Profile Image */}
              <div className="profile-container">
                <div className="profile-card">
                  <div className="profile-image">
                    <img
                      src="/images/HP.png"
                      alt="Harsh Prajapati"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="contact-form">
                {isSubmitted && (
                  <div className="success-message">
                    <FaCheckCircle />
                    <span>
                      Message sent successfully! I'll get back to you soon.
                    </span>
                  </div>
                )}

                <div>
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleInputChange}
                      onFocus={() => setActiveField("name")}
                      onBlur={() => setActiveField("")}
                    />
                  </div>

                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      onFocus={() => setActiveField("email")}
                      onBlur={() => setActiveField("")}
                    />
                  </div>

                  <div className="form-group">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      className="form-input"
                      value={formData.subject}
                      onChange={handleInputChange}
                      onFocus={() => setActiveField("subject")}
                      onBlur={() => setActiveField("")}
                    />
                  </div>

                  <div className="form-group">
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      className="form-input form-textarea"
                      value={formData.message}
                      onChange={handleInputChange}
                      onFocus={() => setActiveField("message")}
                      onBlur={() => setActiveField("")}
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="submit-button"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="loading-spinner" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactPage;
