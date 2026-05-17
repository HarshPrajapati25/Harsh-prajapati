"use client";

import { useEffect, useRef, useState } from "react";
import { FaStar, FaRegStar } from "react-icons/fa";

// Define types
type Skill = {
  name: string;
  level: number;
  description: string;
  icon?: React.ElementType;
};

type Props = {
  skill: Skill;
  delay: number;
};

// Animated Progress Bar Component
function AnimatedProgressBar({ skill, delay }: Props) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => {
            animateProgress();
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const animateProgress = () => {
    let progress = 0;
    const increment = skill.level / 60; // Animate over 1 second (60 frames)

    const animate = () => {
      progress += increment;
      if (progress <= skill.level) {
        setCurrentLevel(Math.min(progress, skill.level));
        requestAnimationFrame(animate);
      } else {
        setCurrentLevel(skill.level);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <>
      <style jsx>{`
        .skill-item {
          background: rgba(0, 0, 0, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 30px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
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
          background: linear-gradient(90deg, rgba(255, 165, 0, 0.5), rgba(255, 99, 71, 0.5));
          border-radius: 6px;
          opacity: 0.6;
          transition: width 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .percentage {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffa500;
          display: inline-block;
          min-width: 3.5ch;
          text-align: right;
          margin-bottom: 5px;
        }

        .skill-description {
          color: #b0b0b0;
          font-size: 0.9rem;
          line-height: 1.5;
        }
      `}</style>

      <div ref={ref} className="skill-item">
        <div className="skill-header">
          <div className="skill-info">
            {skill.icon && <skill.icon className="skill-icon" />}
            <span className="skill-name">{skill.name}</span>
          </div>
          <div className="skill-level">
            <span className="percentage">{Math.round(currentLevel)}%</span>
            <div className="stars">
              {[...Array(5)].map((_, i) => {
                const filled = i < Math.floor(skill.level / 20);
                return filled ? (
                  <FaStar key={i} className="star filled" color="#ffa500" size={14} />
                ) : (
                  <FaRegStar key={i} className="star" color="rgba(255,165,0,0.35)" size={14} />
                );
              })}
            </div>
          </div>
        </div>

        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${currentLevel}%` }} />
          <div className="progress-glow" style={{ width: `${currentLevel}%` }} />
        </div>

        <div className="skill-description">{skill.description}</div>
      </div>
    </>
  );
}

export default AnimatedProgressBar;
