"use client"

import AnimatedCounter from "@/frontend/components/AnimatedCounter";
import { useEffect, useState } from "react";
import { FaClock, FaCode, FaCoffee, FaCss3Alt, FaExternalLinkAlt, FaEye, FaHeart, FaHtml5, FaJs, FaNodeJs, FaProjectDiagram, FaPython, FaReact, FaTrophy } from "react-icons/fa";

function ProjectsPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState("");
const [activeProject, setActiveProject] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");
  const fullText = "Projects";

  useEffect(() => {
    const handleMouseMove = (e:any) => {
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
        setTimeout(typeWriter, 100);
      }
    };
    typeWriter();
  }, []);

  const projects = [
    {
      id: 1,
      title: "Backend Focused Hospital Management",
      img: "/projects/Hospital Management.jpg",
      category: "backend",
      tech: ["Node.js", "MongoDB", "Express"],
      icons: [FaNodeJs, FaCode],
      description: "Comprehensive hospital management system with patient records, appointment scheduling, and staff management.",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 2,
      title: "Backend Focused E-commerce Platform",
      img: "/projects/Ecommerce.webp",
      category: "backend",
      tech: ["Node.js", "Express", "MySQL"],
      icons: [FaNodeJs, FaCode],
      description: "Full-featured e-commerce platform with payment integration, inventory management, and order tracking.",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 3,
      title: "TextUtils using ReactJS",
      img: "/projects/Textutils.png",
      category: "frontend",
      tech: ["React", "JavaScript", "CSS"],
      icons: [FaReact, FaJs],
      description: "Text utility application with features like case conversion, word counting, and text analysis.",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 4,
      title: "Local Chat Application With Node.js",
      img: "/projects/chat-app.png",
      category: "fullstack",
      tech: ["Node.js", "Socket.io", "HTML"],
      icons: [FaNodeJs, FaHtml5],
      description: "Real-time chat application with multiple rooms and user authentication.",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 5,
      title: "Love Calculator Using Python",
      img: "/projects/love-calculator.png",
      category: "python",
      tech: ["Python", "Flask", "HTML"],
      icons: [FaPython, FaHeart],
      description: "Fun love calculator web app built with Python Flask and modern UI design.",
      demoUrl: "#",
      codeUrl: "#"
    },
    {
      id: 6,
      title: "Frontend Gym WebApp Using HTML-CSS-JavaScript",
      img: "/projects/gym-webapp.jpg",
      category: "frontend",
      tech: ["HTML", "CSS", "JavaScript"],
      icons: [FaHtml5, FaCss3Alt],
      description: "Responsive gym website with workout plans, trainer profiles, and membership info.",
      demoUrl: "#",
      codeUrl: "#"
    }
  ];

  const stats = [
    { number: 25, label: "Awards", icon: FaTrophy },
    { number: 12, label: "Complete Projects", icon: FaProjectDiagram },
    { number: 30, label: "Experience Month", icon: FaClock },
    { number: 500, label: "Cups of coffee", icon: FaCoffee },
  ];

  const filters = [
    { key: "all", label: "All Projects" },
    { key: "frontend", label: "Frontend" },
    { key: "backend", label: "Backend" },
    { key: "fullstack", label: "Full Stack" },
    { key: "python", label: "Python" }
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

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
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(15px);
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
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50px;
          padding: 12px 24px;
          color: white;
          font-weight: 600;
          transition: all 0.3s ease;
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
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 25px;
          overflow: hidden;
          transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          cursor: pointer;
          height: 450px;
        }

        .project-card::before {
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
          cursor: pointer;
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
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(15px);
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

        .stat-card {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 30px;
          text-align: center;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .stat-card::before {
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

        .stat-card:hover::before {
          left: 100%;
        }

        .stat-card:hover {
          transform: translateY(-10px);
          border-color: rgba(255, 165, 0, 0.3);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .stat-icon {
          background: linear-gradient(135deg, #ffa500, #ff6347);
          border-radius: 50%;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          font-size: 1.5rem;
          color: black;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 900;
          color: #ffa500;
          margin-bottom: 10px;
          text-shadow: 0 0 20px rgba(255, 165, 0, 0.5);
        }

        .stat-label {
          color: #b0b0b0;
          font-size: 1.1rem;
          font-weight: 500;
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
                  Far far away, behind the word mountains, far from the countries Vokalia 
                  and Consonantia, these projects showcase my passion for creating innovative 
                  digital solutions.
                </p>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="filter-tabs">
              {filters.map((filterItem) => (
                <button
                  key={filterItem.key}
                  className={`filter-tab ${filter === filterItem.key ? 'active' : ''}`}
                  onClick={() => setFilter(filterItem.key)}
                >
                  {filterItem.label}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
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
                      className="project-image"
                    />
                    <div className="project-overlay">
                      <div className="project-actions">
                        <button className="action-btn">
                          <FaEye size={20} />
                        </button>
                        <button className="action-btn">
                          <FaCode size={20} />
                        </button>
                        <button className="action-btn">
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

            {/* Stats Section */}
            <div className="stats-section">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4">Achievement Stats</h2>
                <p className="text-gray-400 text-lg">Numbers that define my journey</p>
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

            {/* Call to Action */}
            <div className="text-center mt-16">
              <div className="inline-block bg-gradient-to-r from-orange-400 to-red-500 rounded-full p-1">
                <a
                  href="https://github.com/HarshPrajapati25"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-transparent transition-all duration-300 inline-block"
                >                  View All Projects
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