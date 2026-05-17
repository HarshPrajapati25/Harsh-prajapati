"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuOutlined, CloseOutlined } from "@ant-design/icons";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/#home" },
    { name: "About", href: "/#about" },
    // { name: "Resume", href: "/#home" },
    { name: "Services", href: "/#services" },
    { name: "Skills", href: "/#skills" },
    { name: "Projects", href: "/#projects" },
    { name: "Contact", href: "/#contact" },
  ];

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const hash = href.split("#")[1];

    if (!hash) {
      return;
    }

    if (pathname !== "/") {
      return;
    }

    event.preventDefault();
    setOpen(false);

    const target = document.getElementById(hash);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <>
      <style jsx>{`
        .neon-logo {
          font-size: 1.5rem;
          font-weight: bold;
          letter-spacing: 0.2em;
          color: #ffffff;
          text-shadow: 
            0 0 5px #ffffff,
            0 0 10px #ffffff,
            0 0 15px #ffffff,
            0 0 20px #a0a0a0;
          position: relative;
          padding: 10px 20px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50px;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(10px);
          animation: neon-glow 3s ease-in-out infinite alternate;
        }

        .neon-logo::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          border-radius: 50px;
          background: conic-gradient(from 0deg, #ffffff, #a0a0a0, #ffffff);
          z-index: -1;
          animation: rotate 4s linear infinite;
          opacity: 0.3;
        }

        @keyframes neon-glow {
          0%, 100% {
            text-shadow: 
              0 0 5px #ffffff,
              0 0 10px #ffffff,
              0 0 15px #ffffff,
              0 0 20px #a0a0a0;
          }
          50% {
            text-shadow: 
              0 0 8px #ffffff,
              0 0 16px #ffffff,
              0 0 24px #ffffff,
              0 0 32px #a0a0a0;
          }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .nav-link {
          position: relative;
          transition: all 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #ffa500, #ff6b00);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-link.active::after {
          width: 100%;
        }
      `}</style>

      <header className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-md border-b border-white/10 z-50">
        <nav className="flex items-center justify-between px-8 md:px-16 py-4">
          {/* Neon Logo */}
          <div className="neon-logo">
            HARSHP
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {links.map((link) => {
              const isActive = pathname === "/"; // keep highlight when on homepage
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href)}
                  className={`nav-link text-lg font-medium text-white hover:text-orange-400 transition-colors ${
                    isActive && link.name === 'Home' ? 'active text-orange-400' : ''
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Mobile Hamburger */}
          <button 
            className="md:hidden p-2 text-white hover:text-orange-400 transition-colors" 
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseOutlined className="text-2xl" /> : <MenuOutlined className="text-2xl" />}
          </button>
        </nav>

        {/* Mobile Dropdown */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out 
            ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="bg-black/60 backdrop-blur-md p-6 m-4 rounded-2xl border border-white/10">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-left text-lg font-medium hover:text-orange-400 transition-colors py-2 text-white`}
                  onClick={(event) => handleNavClick(event, link.href)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
