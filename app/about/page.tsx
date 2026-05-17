"use client"

import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import { FaChessKnight, FaMusic } from "react-icons/fa";
import { GiCricketBat } from "react-icons/gi";


function AboutPage() {
  const [typedText, setTypedText] = useState("");
  const fullText = "About Me";

  useEffect(() => {
    let i = 0;
    let timeoutId: NodeJS.Timeout;
    const typeWriter = () => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
        timeoutId = setTimeout(typeWriter, 150);
      }
    };
    const delayTimeout = setTimeout(typeWriter, 300);
    return () => {
      clearTimeout(timeoutId);
      clearTimeout(delayTimeout);
    };
  }, []);

  return (
    <>
      <style jsx>{`
        .about-bg {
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

        .about-bg::before {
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

        .profile-container {
          perspective: 1000px;
        }

        .profile-card {
          background: linear-gradient(135deg, #ffa500 0%, #ff6347 50%, #8a2be2 100%);
          border-radius: 30px;
          padding: 8px;
          transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
          box-shadow: 
            0 25px 50px rgba(255, 165, 0, 0.3),
            0 0 100px rgba(138, 43, 226, 0.2);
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

        @keyframes shimmer {
          0% {
            transform: translateX(-100%) translateY(-100%) rotate(45deg);
          }
          100% {
            transform: translateX(100%) translateY(100%) rotate(45deg);
          }
        }

        .profile-card:hover {
          transform: rotateY(10deg) rotateX(5deg) scale(1.05);
        }

        .profile-image {
          background: #000;
          border-radius: 22px;
          overflow: hidden;
        }

        .content-card {
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 25px;
          padding: 40px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
          position: relative;
        }

        .content-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            135deg,
            rgba(255, 165, 0, 0.05),
            rgba(138, 43, 226, 0.05)
          );
          border-radius: 25px;
          pointer-events: none;
        }

        .typing-animation {
          border-right: 3px solid #ffa500;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 50% { border-color: transparent; }
          51%, 100% { border-color: #ffa500; }
        }

        .glow-text {
          background: linear-gradient(135deg, #ffffff 0%, #ffa500 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 4px 8px rgba(255, 165, 0, 0.3));
        }

        .info-item {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          padding: 15px 20px;
          margin: 10px 0;
          transition: transform 0.3s ease, background 0.3s ease, border-color 0.3s ease;
        }

        .info-item:hover {
          background: rgba(255, 165, 0, 0.1);
          border-color: rgba(255, 165, 0, 0.3);
          transform: translateX(10px);
        }

        .skill-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 25px;
          text-align: center;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .skill-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 165, 0, 0.1),
            transparent
          );
          transition: left 0.6s ease;
        }

        .skill-card:hover::before {
          left: 100%;
        }

        .skill-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(255, 165, 0, 0.2);
          border-color: rgba(255, 165, 0, 0.5);
        }

        .progress-bar {
          background: rgba(255, 255, 255, 0.1);
          height: 8px;
          border-radius: 4px;
          overflow: hidden;
          margin-top: 15px;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #ffa500, #ff6347);
          border-radius: 4px;
          transition: width 2s ease;
          box-shadow: 0 0 20px rgba(255, 165, 0, 0.5);
        }

        .download-button {
          background: linear-gradient(135deg, #ffa500, #ff6347);
          color: #000;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          border: none;
          padding: 15px 35px;
          border-radius: 50px;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
          cursor: pointer;
        }

        .download-button::before {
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

        .download-button:hover::before {
          left: 100%;
        }

        .download-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(255, 165, 0, 0.4);
        }

        .projects-counter {
          background: linear-gradient(135deg, #ffa500, #ff6347);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 4rem;
          font-weight: 900;
          text-shadow: 0 0 30px rgba(255, 165, 0, 0.5);
        }

        .interests-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 28px;
        }

        .interest-chip {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 18px;
          padding: 16px 14px;
          text-align: center;
          color: white;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        .interest-chip:hover {
          transform: translateY(-5px);
          border-color: rgba(255, 165, 0, 0.35);
        }

        .interest-chip-icon {
          color: #ffa500;
          font-size: 1.35rem;
          margin-bottom: 10px;
        }

        .interest-chip-label {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .interest-chip-copy {
          color: #c7c7c7;
          font-size: 0.82rem;
          line-height: 1.5;
          margin-top: 6px;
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
          animation: float 8s ease-in-out infinite;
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
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #8a2be2, #4b0082);
          transform: rotate(45deg);
          animation-delay: 3s;
        }

        .floating-shape:nth-child(3) {
          bottom: 30%;
          left: 15%;
          width: 120px;
          height: 60px;
          background: linear-gradient(45deg, #ff4500, #ffa500);
          border-radius: 30px;
          animation-delay: 6s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-30px) rotate(5deg);
          }
          66% {
            transform: translateY(15px) rotate(-3deg);
          }
        }

        @media (max-width: 768px) {
          .profile-card {
            width: 280px;
            height: 350px;
          }
          
          .content-card {
            padding: 25px;
          }
          
          .projects-counter {
            font-size: 3rem;
          }

          .interests-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="about-bg">

        {/* Floating background elements */}
        <div className="floating-elements">
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
        </div>

        <div className="relative z-10 pt-24 px-6 lg:px-16 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              
              {/* Left: Profile Image */}
              <div className="flex justify-center lg:justify-start profile-container">
                <div className="profile-card w-80 h-96 lg:w-96 lg:h-[480px]">
                  <div className="profile-image w-full h-full">
                    <img
                      src="/images/HH.png"
                      alt="Harsh Prajapati"
                      width="384"
                      height="480"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Content */}
              <div className="content-card">
                {/* Animated Title */}
                <div className="mb-8">
                  <h1 className="glow-text text-5xl lg:text-6xl font-black mb-4 typing-animation">
                    {typedText}
                  </h1>
                  <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded"></div>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-2xl">
                  I&apos;m a <span className="text-orange-400 font-semibold">Backend Engineer</span> currently working at WebMob Technologies, where I build production systems across FinTech, AI, and Healthcare. My work centers on Node.js, Python, PostgreSQL, Redis, RabbitMQ, and AWS, with a strong focus on performance, reliability, and real-time product experiences.
                </p>

                <div className="interests-grid">
                  <div className="interest-chip">
                    <div className="interest-chip-icon">
                      <FaChessKnight />
                    </div>
                    <div className="interest-chip-label">Chess</div>
                    <div className="interest-chip-copy">
                      Strategy and long-term thinking shape how I solve problems.
                    </div>
                  </div>
                  <div className="interest-chip">
                    <div className="interest-chip-icon">
                      <GiCricketBat />
                    </div>
                    <div className="interest-chip-label">Cricket</div>
                    <div className="interest-chip-copy">
                      Team spirit and staying composed matter to me on and off the field.
                    </div>
                  </div>
                  <div className="interest-chip">
                    <div className="interest-chip-icon">
                      <FaMusic />
                    </div>
                    <div className="interest-chip-label">Music</div>
                    <div className="interest-chip-copy">
                      Music keeps me energized, focused, and creatively balanced.
                    </div>
                  </div>
                </div>

                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="info-item">
                    <span className="text-orange-400 font-semibold">Name:</span>
                    <span className="text-white ml-2">Harsh Prajapati</span>
                  </div>
                  <div className="info-item">
                    <span className="text-orange-400 font-semibold">Role:</span>
                    <span className="text-white ml-2">Software Developer</span>
                  </div>
                  <div className="info-item">
                    <span className="text-orange-400 font-semibold">Address:</span>
                    <span className="text-white ml-2">Ahmedabad, India</span>
                  </div>
                  <div className="info-item">
                    <span className="text-orange-400 font-semibold">Email:</span>
                    <span className="text-white ml-2">harshp2583@gmail.com</span>
                  </div>
                  <div className="info-item">
                    <span className="text-orange-400 font-semibold">Phone:</span>
                    <span className="text-white ml-2">+91 9157783225</span>
                  </div>
                </div>

                {/* Projects Counter and Download Button */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="text-center sm:text-left">
                    <div className="projects-counter">3+</div>
                    <p className="text-gray-300 text-lg font-medium">Featured Resume Projects</p>
                  </div>
                  <a
                    href="/images/HARSH%20PRAJAPATI.pdf"
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-white/60 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white hover:text-black"
                  >
                    Download CV
                    <Download className="h-5 w-5" />
                  </a>
                  {/* <button className="download-button flex items-center gap-3">
                    Download CV
                  </button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AboutPage;
