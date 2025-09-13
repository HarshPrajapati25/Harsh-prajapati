"use client";
import AnimatedProgressBar from "@/frontend/components/AnimatedProgressBar";
import { useEffect, useState } from "react";
import { FaCode } from "react-icons/fa";

type Skill = {
  name: string;
  level: number;
  description: string;
  icon?: React.ElementType;
};

type SkillCategories = {
  frontend: Skill[];
  backend: Skill[];
  tools: Skill[];
};

type CategoryKey = keyof SkillCategories;

type Category = {
  key: CategoryKey;
  label: string;
  icon?: React.ElementType;
};  

function SkillsPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("frontend");
  const fullText = "Skills";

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

  const skillCategories = {
    frontend: [
      {
        name: "HTML",
        level: 90,
        // icon: FaHtml5,
        description: "Semantic markup and modern HTML5 features",
      },
      {
        name: "CSS",
        level: 85,
        // icon: FaCss3Alt,
        description: "Advanced styling, animations, and responsive design",
      },
      {
        name: "JavaScript",
        level: 80,
        // icon: FaJs,
        description: "ES6+, DOM manipulation, and modern frameworks",
      },
      {
        name: "React",
        level: 85,
        // icon: FaReact,
        description: "Hooks, Context API, and component architecture",
      },
    ],
    backend: [
      {
        name: "Node.js",
        level: 75,
        // icon: FaNodeJs,
        description: "Server-side JavaScript and API development",
      },
      {
        name: "Python",
        level: 80,
        // icon: FaPython,
        description: "Web development, scripting, and data analysis",
      },
      {
        name: "Database",
        level: 70,
        // icon: FaDatabase,
        description: "SQL, MongoDB, and database design",
      },
    ],
    tools: [
      {
        name: "Git/GitHub",
        level: 85,
        // icon: FaCode,
        description: "Version control and collaborative development",
      },
      {
        name: "Analytics",
        level: 75,
        // icon: FaChartLine,
        description: "Performance monitoring and data insights",
      },
    ],
  };

  const categories: Category[] = [
    { key: "frontend", label: "Frontend", icon: FaCode },
    { key: "backend", label: "Backend", icon: FaCode },
    { key: "tools", label: "Tools & Others", icon: FaCode },
  ];

  return (
    <>
      <style jsx>{`
        .skills-bg {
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

        .skills-bg::before {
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

        .category-tabs {
          display: flex;
          gap: 20px;
          justify-content: center;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .category-tab {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50px;
          padding: 15px 30px;
          color: white;
          font-weight: 600;
          transition: all 0.3s ease;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .category-tab.active {
          background: linear-gradient(135deg, #ffa500, #ff6347);
          color: black;
          border-color: rgba(255, 165, 0, 0.5);
          box-shadow: 0 10px 30px rgba(255, 165, 0, 0.3);
        }

        .category-tab:hover:not(.active) {
          border-color: rgba(255, 165, 0, 0.3);
          background: rgba(255, 165, 0, 0.1);
        }

        .skills-grid {
          display: grid;
          gap: 30px;
          max-width: 800px;
          margin: 0 auto;
        }

        .skill-item {
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 30px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .skill-item::before {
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
          border-radius: 20px;
          pointer-events: none;
        }

        .skill-item:hover {
          border-color: rgba(255, 165, 0, 0.3);
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .skill-info {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .skill-icon {
          font-size: 2rem;
          color: #ffa500;
          padding: 10px;
          background: rgba(255, 165, 0, 0.1);
          border-radius: 10px;
        }

        .skill-name {
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
        }

        .skill-level {
          text-align: right;
        }

        .percentage {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffa500;
          display: block;
          margin-bottom: 5px;
        }

        .stars {
          display: flex;
          gap: 2px;
        }

        .star {
          color: rgba(255, 165, 0, 0.3);
          font-size: 0.8rem;
          transition: all 0.3s ease;
        }

        .star.filled {
          color: #ffa500;
        }

        .progress-container {
          position: relative;
          height: 12px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 6px;
          overflow: hidden;
          margin-bottom: 15px;
        }

        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #ffa500, #ff6347);
          border-radius: 6px;
          transition: width 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          position: relative;
        }

        .progress-glow {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          background: linear-gradient(90deg, #ffa500, #ff6347);
          border-radius: 6px;
          filter: blur(8px);
          opacity: 0.6;
          transition: width 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .skill-description {
          color: #b0b0b0;
          font-size: 0.9rem;
          line-height: 1.5;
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
          animation: float 12s ease-in-out infinite;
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
          animation-delay: 4s;
        }

        .floating-shape:nth-child(3) {
          bottom: 20%;
          left: 15%;
          width: 80px;
          height: 80px;
          background: linear-gradient(45deg, #ff4500, #ffa500);
          transform: rotate(45deg);
          animation-delay: 8s;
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

        @media (max-width: 768px) {
          .skills-grid {
            padding: 0 20px;
          }

          .skill-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }

          .skill-level {
            text-align: left;
          }
        }
      `}</style>

      <div className="skills-bg">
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
          <div className="max-w-6xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-16">
              <h1 className="glow-text text-5xl lg:text-7xl font-black mb-6 typing-animation">
                {typedText}
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded mx-auto mb-8"></div>

              <div className="intro-text">
                <p className="text-gray-300 text-lg leading-relaxed">
                  Proficient in front-end and back-end technologies, with strong
                  expertise in HTML, CSS, JavaScript, Python, and modern web
                  frameworks.
                </p>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="category-tabs">
              {categories.map((category) => (
                <button
                  key={category.key}
                  className={`category-tab ${
                    activeCategory === category.key ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(category.key)}
                >
                  {category.icon && <category.icon />}
                  {category.label}
                </button>
              ))}
            </div>

            {/* Skills Grid */}
            <div className="skills-grid">
              {skillCategories[activeCategory].map((skill: any, index: any) => (
                <AnimatedProgressBar
                  key={`${activeCategory}-${skill.name}`}
                  skill={skill}
                  delay={index * 200}
                />
              ))}
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">
                  5+
                </div>
                <div className="text-gray-300">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">
                  10+
                </div>
                <div className="text-gray-300">Technologies</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">
                  50+
                </div>
                <div className="text-gray-300">Projects Completed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SkillsPage;
