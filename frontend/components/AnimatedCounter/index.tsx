import { useEffect, useRef, useState } from "react";

type AnimatedCounterProps = {
  target: number;
  label: string;
  icon: React.ElementType;
  delay?: number;
};

function AnimatedCounter({ target, label, icon: Icon, delay = 0 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          setTimeout(() => {
            animateCounter();
          }, delay);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible, delay]);

  const animateCounter = () => {
    let start = 0;
    const increment = target / 60; // ~1 second animation (60fps)

    const animate = () => {
      start += increment;
      if (start <= target) {
        setCount(Math.floor(start));
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <>
      <style jsx>{`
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
      `}</style>

      <div ref={ref} className="stat-card">
        <div className="stat-icon">
          <Icon />
        </div>
        <div className="stat-number">{count}</div>
        <div className="stat-label">{label}</div>
      </div>
    </>
  );
}

export default AnimatedCounter;
