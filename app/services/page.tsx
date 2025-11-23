"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Import your icons/images
import webdesign from "../../public/assets/web-design.gif";

const ServicesPage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [typedText, setTypedText] = useState("");
  const fullText = "Services";

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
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

  const services = [
    {
      id: 1,
      title: "Web Design",
      subtitle: "Creative UI/UX Solutions",
      icon: webdesign,
      gradient: "from-blue-500 via-purple-500 to-pink-500",
      description:
        "Creating stunning, responsive websites with modern design principles and user-centric interfaces.",
      features: [
        "Responsive Design",
        "Modern UI/UX",
        "Cross-browser Compatible",
        "Mobile First",
      ],
    },
    {
      id: 2,
      title: "Machine Learning",
      subtitle: "AI & Python Development",
      icon: webdesign,
      gradient: "from-green-400 via-blue-500 to-purple-600",
      description:
        "Building intelligent solutions using Python, TensorFlow, and advanced ML algorithms.",
      features: [
        "Data Analysis",
        "Predictive Models",
        "Neural Networks",
        "Algorithm Optimization",
      ],
    },
    {
      id: 3,
      title: "Web Development",
      subtitle: "Full-Stack Solutions",
      icon: webdesign,
      gradient: "from-orange-400 via-red-500 to-pink-500",
      description:
        "Developing scalable web applications with modern frameworks and robust backend systems.",
      features: [
        "Full-Stack Development",
        "API Integration",
        "Database Design",
        "Performance Optimization",
      ],
    },
  ];

  return (
    <>
      <style jsx>{`
        .services-bg {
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

        .services-bg::before {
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

        .service-card {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 25px;
          padding: 40px;
          transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
          cursor: pointer;
          height: 500px;
        }

        .service-card:hover {
          transform: translateY(-20px);
          border-color: rgba(255, 165, 0, 0.5);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4),
            0 0 50px rgba(255, 165, 0, 0.1);
        }

        .service-card.active {
          transform: translateY(-25px) scale(1.05);
          border-color: rgba(255, 165, 0, 0.8);
          box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5),
            0 0 100px rgba(255, 165, 0, 0.3);
        }

        .service-icon {
          background: linear-gradient(135deg, #ffa500, #ff6347);
          border-radius: 20px;
          padding: 20px;
          display: inline-block;
          margin-bottom: 20px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .feature-item {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          padding: 8px 16px;
          transition: all 0.3s ease;
          font-size: 0.85rem;
        }

        .feature-item:hover {
          background: rgba(255, 165, 0, 0.1);
          border-color: rgba(255, 165, 0, 0.3);
        }

        .intro-text {
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 30px;
          max-width: 800px;
          margin: 0 auto 60px;
        }
      `}</style>

      <div className="services-bg">
        {/* Custom cursor */}
        <div
          className="floating-cursor"
          style={{
            left: mousePosition.x - 10,
            top: mousePosition.y - 10,
          }}
        />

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
                  💡 I specialize in creating modern, user-friendly websites
                  with clean design, developing scalable web applications, and
                  building intelligent machine learning solutions using Python
                  to deliver innovative and efficient digital experiences.
                </p>
              </div>
            </div>

            {/* Services Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`service-card ${
                    activeCard === service.id ? "active" : ""
                  }`}
                  onMouseEnter={() => setActiveCard(service.id)}
                  onMouseLeave={() => setActiveCard(null)}
                >
                  {/* Service Icon */}
                  <div className="service-icon">
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={60}
                      height={60}
                    />
                  </div>

                  {/* Service Title */}
                  <h3 className="text-white text-2xl font-bold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-orange-400 text-lg font-medium mb-4">
                    {service.subtitle}
                  </p>

                  {/* Divider */}
                  <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-red-500 mb-6"></div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="feature-item text-gray-400 text-center"
                      >
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="inline-block bg-gradient-to-r from-orange-400 to-red-500 rounded-full p-1">
                <Link
                  href="/#contact"
                  className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-transparent transition-all duration-300 inline-block"
                >
                  Let's Work Together
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ServicesPage;
