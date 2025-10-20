"use client";

import Navbar from "@/frontend/components/navbar";
import SideNavbar from "@/frontend/components/sideNavbar";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { FaLinkedin, FaGithub, FaInstagram, FaTwitter } from "react-icons/fa";

function HomePage() {
  return (
    <>
      <style jsx>{`
        .hero-bg {
          background: linear-gradient(
            135deg,
            #0a0a0a 0%,
            #1a1a2e 50%,
            #16213e 100%
          );
          position: relative;
          overflow: hidden;
        }

        .hero-bg::before {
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
            ),
            radial-gradient(
              circle at 40% 40%,
              rgba(255, 69, 0, 0.05) 0%,
              transparent 50%
            );
        }

        .floating-shapes {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .shape {
          position: absolute;
          opacity: 0.1;
          animation: float 6s ease-in-out infinite;
        }

        .shape:nth-child(1) {
          top: 20%;
          left: 10%;
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #ffa500, #ff6347);
          border-radius: 50%;
          animation-delay: 0s;
        }

        .shape:nth-child(2) {
          top: 60%;
          right: 15%;
          width: 120px;
          height: 120px;
          background: linear-gradient(45deg, #8a2be2, #4b0082);
          border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
          animation-delay: 2s;
        }

        .shape:nth-child(3) {
          bottom: 20%;
          left: 20%;
          width: 60px;
          height: 60px;
          background: linear-gradient(45deg, #ff4500, #ffa500);
          transform: rotate(45deg);
          animation-delay: 4s;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
        }

        .hero-content {
          position: relative;
          z-index: 10;
        }

        .hello-badge {
          background: linear-gradient(135deg, #ffa500, #ff6347);
          color: #000;
          padding: 8px 20px;
          border-radius: 25px;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          display: inline-block;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 165, 0, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(255, 165, 0, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 165, 0, 0);
          }
        }

        .main-title {
          background: linear-gradient(135deg, #ffffff 0%, #ffa500 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 4px 8px rgba(255, 165, 0, 0.3));
        }

        .subtitle {
          color: #e0e0e0;
          font-weight: 300;
          letter-spacing: 2px;
        }

        .description {
          color: #b0b0b0;
          line-height: 1.8;
          max-width: 600px;
        }

        .cta-button {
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
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
        }

        .cta-button::before {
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

        .cta-button:hover::before {
          left: 100%;
        }

        .cta-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(255, 165, 0, 0.4);
        }

        .cta-button:focus-visible {
          outline: none;
          box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.6);
        }

        .secondary-button {
          background: transparent;
          color: #fff;
          border: 2px solid #fff;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 13px 35px;
          border-radius: 50px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .secondary-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: #fff;
          transition: left 0.3s ease;
          z-index: -1;
        }

        .secondary-button:hover {
          color: #000;
          border-color: #ffa500;
        }

        .secondary-button:hover::before {
          left: 0;
        }

        .profile-section {
          position: relative;
          z-index: 5;
        }

        .profile-card {
          background: linear-gradient(135deg, #8a2be2 0%, #ff1493 100%);
          border-radius: 30px;
          padding: 40px;
          width: 350px;
          height: 450px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 25px 50px rgba(138, 43, 226, 0.3),
            0 0 50px rgba(255, 20, 147, 0.2);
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

        .mobile-social {
          position: fixed;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 40;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(15px);
          border-radius: 25px;
          padding: 15px 25px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        @media (max-width: 1024px) {
          .profile-section {
            display: none;
          }
        }
      `}</style>

      <div className="hero-bg min-h-screen relative">
        {/* Navbar */}
        <Navbar />

        {/* Side Navbar */}
        <SideNavbar />

        {/* Floating Shapes */}
        <div className="floating-shapes">
          <div className="shape"></div>
          <div className="shape"></div>
          <div className="shape"></div>
        </div>

        {/* Main Content */}
        <div className="hero-content flex items-center min-h-screen pt-24 px-6 lg:px-16">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="text-center lg:text-left space-y-8">
                {/* Hello Badge */}
                <div>
                  <span className="hello-badge">Hello!</span>
                </div>

                {/* Main Title */}
                <h1 className="main-title text-5xl md:text-6xl lg:text-7xl font-black leading-tight">
                  I'm Harsh
                  <br />
                  Prajapati
                </h1>

                {/* Subtitle */}
                <p className="subtitle text-2xl md:text-3xl">A Web Designer</p>

                {/* Description */}
                <p className="description text-lg md:text-xl mx-auto lg:mx-0">
                  A Result-Oriented Web Developer building and managing Websites
                  and Web Applications that lead to the success of the overall
                  product!
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                  <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full border border-white/60 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white hover:text-black">
                    Hire Me
                  </Link>
                  <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 rounded-full border border-white/60 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white hover:text-black"
                  >
                    My Works
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </div>
              </div>

              {/* Right Profile Section */}
              <div className="flex justify-center ">
                <div className="profile-card">
                  <img
                    src={"/images/professional.png"}
                    alt="Harsh Prajapati"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Social Icons */}
        <div className="mobile-social lg:hidden">
          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/harsh-prajapati-4a622425b/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="text-white hover:text-blue-400 text-2xl transition-colors" />
            </a>
            <a
              href="https://github.com/HarshPrajapati25/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="text-white hover:text-gray-400 text-2xl transition-colors" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="text-white hover:text-pink-400 text-2xl transition-colors" />
            </a>
            <a
              href="https://x.com/HarshP2583"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter className="text-white hover:text-blue-400 text-2xl transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;
