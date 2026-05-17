"use client";

import AnimatedCounter from "@/frontend/components/AnimatedCounter";
import { useEffect, useState } from "react";
import {
  FaBolt,
  FaCode,
  FaComments,
  FaExternalLinkAlt,
  FaEye,
  FaProjectDiagram,
  FaRobot,
  FaServer,
} from "react-icons/fa";

function ProjectsPage() {
  const [typedText, setTypedText] = useState("");
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");
  const fullText = "Projects";

  useEffect(() => {
    let i = 0;
    let timeoutId: NodeJS.Timeout;
    const typeWriter = () => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
        timeoutId = setTimeout(typeWriter, 100);
      }
    };
    const delayTimeout = setTimeout(typeWriter, 300);
    return () => {
      clearTimeout(timeoutId);
      clearTimeout(delayTimeout);
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "Loan Marketplace Platform",
      img: "/projects/Hospital Management.jpg",
      category: "backend",
      tech: ["Node.js", "PostgreSQL", "Redis", "RabbitMQ", "AWS S3", "Stripe"],
      icons: [FaServer, FaComments],
      description:
        "Architected lending APIs for loan matching, collateral management, a 7-step repayment flow, and queue-driven notifications for a FinTech platform.",
      demoUrl: "#",
      codeUrl: "#",
    },
    {
      id: 2,
      title: "Real Estate Multi-Bank Co-Lending Platform",
      img: "/projects/Ecommerce.webp",
      category: "backend",
      tech: ["Node.js", "PostgreSQL", "Redis", "RabbitMQ", "Stripe", "Wise"],
      icons: [FaServer, FaBolt],
      description:
        "Built the backend for a co-lending system spanning 5+ financial institutions with RBAC repayment scheduling and multi-level Redis caching.",
      demoUrl: "#",
      codeUrl: "#",
    },
    {
      id: 3,
      title: "AI / Home-Design & Commerce Platform",
      img: "/projects/chat-app.png",
      category: "ai",
      tech: ["Python", "React.js", "AWS S3", "Gemini", "ChatGPT-4o", "WebSockets"],
      icons: [FaRobot, FaCode],
      description:
        "Created AI image-processing APIs, LLM-powered vendor search, and analytics automation with real-time streaming and media pipelines.",
      demoUrl: "#",
      codeUrl: "#",
    },
    {
      id: 4,
      title: "Real-Time 4-Party Chat Infrastructure",
      img: "/projects/chat-app.png",
      category: "fullstack",
      tech: ["Node.js", "WebSockets", "Redis", "Distributed Locking"],
      icons: [FaComments, FaServer],
      description:
        "Delivered real-time lender and borrower messaging with sub-50ms delivery and distributed locking to prevent race conditions in credit updates.",
      demoUrl: "#",
      codeUrl: "#",
    },
  ];

  const stats = [
    { number: 4, label: "Production Projects", icon: FaProjectDiagram },
    { number: 20, label: "Tech Skills Listed", icon: FaCode },
    { number: 30, label: "Experience Months", icon: FaBolt },
    { number: 50, label: "LeetCode Badge Days", icon: FaEye },
  ];

  const filters = [
    { key: "all", label: "All Projects" },
    { key: "backend", label: "Backend" },
    { key: "fullstack", label: "Full Stack" },
    { key: "ai", label: "AI Systems" },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <>
      <style jsx>{`
        .projects-bg {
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

        .projects-bg::before {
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
          animation: float 15s ease-in-out infinite;
        }

        .floating-shape:nth-child(1) {
          top: 10%;
          left: 5%;
          width: 120px;
          height: 120px;
          background: linear-gradient(45deg, #ffa500, #ff6347);
          border-radius: 50%;
          animation-delay: 0s;
        }

        .floating-shape:nth-child(2) {
          top: 60%;
          right: 10%;
          width: 100px;
          height: 100px;
          background: linear-gradient(45deg, #8a2be2, #4b0082);
          transform: rotate(45deg);
          animation-delay: 5s;
        }

        .floating-shape:nth-child(3) {
          bottom: 20%;
          left: 15%;
          width: 140px;
          height: 80px;
          background: linear-gradient(45deg, #ff4500, #ffa500);
          border-radius: 40px;
          animation-delay: 10s;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-40px) rotate(3deg);
          }
          66% {
            transform: translateY(20px) rotate(-2deg);
          }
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

        .intro-text {
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 30px;
          max-width: 800px;
          margin: 0 auto 60px;
          text-align: center;
        }

        .filter-tabs {
          display: flex;
          gap: 15px;
          justify-content: center;
          margin-bottom: 50px;
          flex-wrap: wrap;
        }

        .filter-tab {
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50px;
          padding: 12px 24px;
          color: white;
          font-weight: 600;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
          font-size: 0.9rem;
        }

        .filter-tab.active {
          background: linear-gradient(135deg, #ffa500, #ff6347);
          color: black;
          border-color: rgba(255, 165, 0, 0.5);
          box-shadow: 0 10px 30px rgba(255, 165, 0, 0.3);
        }

        .filter-tab:hover:not(.active) {
          border-color: rgba(255, 165, 0, 0.3);
          background: rgba(255, 165, 0, 0.1);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 30px;
          margin-bottom: 80px;
        }

        .project-card {
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 25px;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          cursor: pointer;
          height: 450px;
        }

        .project-card::before {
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

        .project-card:hover {
          transform: translateY(-15px);
          border-color: rgba(255, 165, 0, 0.5);
          box-shadow:
            0 30px 60px rgba(0, 0, 0, 0.4),
            0 0 50px rgba(255, 165, 0, 0.1);
        }

        .project-card:hover::before {
          background: linear-gradient(
            135deg,
            rgba(255, 165, 0, 0.05),
            rgba(138, 43, 226, 0.05)
          );
        }

        .project-image {
          width: 100%;
          height: 250px;
          object-fit: cover;
          transition: all 0.6s ease;
        }

        .project-card:hover .project-image {
          transform: scale(1.1);
        }

        .project-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 250px;
          background: linear-gradient(
            135deg,
            rgba(0, 0, 0, 0.8),
            rgba(255, 165, 0, 0.2)
          );
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: all 0.3s ease;
        }

        .project-card:hover .project-overlay {
          opacity: 1;
        }

        .project-actions {
          display: flex;
          gap: 15px;
        }

        .action-btn {
          background: rgba(255, 255, 255, 0.9);
          border: none;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: default;
          transition: all 0.3s ease;
          color: #333;
        }

        .action-btn:hover {
          background: #ffa500;
          transform: scale(1.1);
          color: white;
        }

        .project-content {
          padding: 25px;
          height: 200px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .project-title {
          color: white;
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 10px;
          line-height: 1.3;
        }

        .project-description {
          color: #b0b0b0;
          font-size: 0.9rem;
          line-height: 1.5;
          margin-bottom: 15px;
          flex-grow: 1;
        }

        .project-tech {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 15px;
        }

        .tech-tag {
          background: rgba(255, 165, 0, 0.1);
          border: 1px solid rgba(255, 165, 0, 0.3);
          border-radius: 15px;
          padding: 4px 12px;
          font-size: 0.8rem;
          color: #ffa500;
        }

        .project-icons {
          display: flex;
          gap: 10px;
        }

        .tech-icon {
          color: #ffa500;
          font-size: 1.5rem;
        }

        .stats-section {
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 25px;
          padding: 40px;
          margin-top: 60px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .project-card {
            height: auto;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="projects-bg">
        <div className="floating-elements">
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
          <div className="floating-shape"></div>
        </div>

        <div className="relative z-10 pt-24 px-6 lg:px-16 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="glow-text text-5xl lg:text-7xl font-black mb-6 typing-animation">
                {typedText}
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded mx-auto mb-8"></div>

              <div className="intro-text">
                <p className="text-gray-300 text-lg leading-relaxed">
                  These highlights come directly from my resume and focus on
                  production work in FinTech, co-lending infrastructure, AI
                  media workflows, and real-time communication systems.
                </p>
              </div>
            </div>

            <div className="filter-tabs">
              {filters.map((filterItem) => (
                <button
                  key={filterItem.key}
                  className={`filter-tab ${filter === filterItem.key ? "active" : ""}`}
                  onClick={() => setFilter(filterItem.key)}
                >
                  {filterItem.label}
                </button>
              ))}
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="project-card"
                  onMouseEnter={() => setActiveProject(project.id)}
                  onMouseLeave={() => setActiveProject(null)}
                >
                  <div className="relative">
                    <img
                      src={project.img}
                      alt={project.title}
                      width="400"
                      height="250"
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="project-image"
                    />
                    <div className="project-overlay">
                      <div className="project-actions">
                        <button className="action-btn" aria-label="View project summary">
                          <FaEye size={20} />
                        </button>
                        <button className="action-btn" aria-label="View project tech stack">
                          <FaCode size={20} />
                        </button>
                        <button className="action-btn" aria-label="Project overview">
                          <FaExternalLinkAlt size={18} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="project-content">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>

                    <div className="project-tech">
                      {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-icons">
                      {project.icons.map((Icon, iconIndex) => (
                        <Icon key={iconIndex} className="tech-icon" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="stats-section">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">Achievement Stats</h2>
                <p className="text-gray-400 text-lg">Numbers pulled from my resume journey</p>
              </div>

              <div className="stats-grid">
                {stats.map((stat, index) => (
                  <AnimatedCounter
                    key={index}
                    target={stat.number}
                    label={stat.label}
                    icon={stat.icon}
                    delay={index * 200}
                  />
                ))}
              </div>
            </div>

            <div className="text-center mt-16">
              <div className="inline-block bg-gradient-to-r from-orange-400 to-red-500 rounded-full p-1">
                <a
                  href="https://github.com/HarshPrajapati25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-transparent transition-all duration-300 inline-block"
                >
                  View GitHub Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProjectsPage;
