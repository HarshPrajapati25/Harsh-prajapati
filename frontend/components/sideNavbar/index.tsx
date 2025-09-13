import Image from "next/image";
import linkedinGif from "../../../public/assets/linkedin.gif";
import githubGif from "../../../public/assets/github.gif";
import instagramGif from "../../../public/assets/instagram.gif";
import twitterGif from "../../../public/assets/twitter.gif";

function SideNavbar() {
  const socialLinks = [
    {
      src: linkedinGif,
      href: "https://www.linkedin.com/in/harsh-prajapati-4a622425b/",
      hoverBg: "rgba(0, 119, 181, 0.3)",
      borderColor: "#0077b5",
      label: "LinkedIn",
    },
    {
      src: githubGif,
      href: "https://github.com/HarshPrajapati25/",
      hoverBg: "rgba(51, 51, 51, 0.3)",
      borderColor: "#333",
      label: "GitHub",
    },
    {
      src: instagramGif,
      href: "https://www.instagram.com",
      hoverBg: "rgba(225, 48, 108, 0.3)",
      borderColor: "#e1306c",
      label: "Instagram",
    },
    {
      src: twitterGif,
      href: "https://x.com/HarshP2583",
      hoverBg: "rgba(29, 161, 242, 0.3)",
      borderColor: "#1da1f2",
      label: "Twitter",
    },
  ];

  return (
    <>
      <style jsx>{`
        .social-sidebar {
          position: fixed;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          z-index: 40;
        }

        .social-container {
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0 25px 25px 0;
          padding: 20px 15px;
          box-shadow: 
            0 10px 30px rgba(0, 0, 0, 0.3),
            0 0 20px rgba(255, 255, 255, 0.05);
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          margin: 15px 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid rgba(255, 255, 255, 0.2);
          position: relative;
          overflow: hidden;
        }

        .social-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, rgba(255, 255, 255, 0.1), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .social-link:hover {
          transform: scale(1.15) translateX(10px);
          box-shadow: 
            0 15px 35px rgba(0, 0, 0, 0.4),
            0 0 25px rgba(255, 255, 255, 0.1);
        }

        .social-link:hover::before {
          opacity: 1;
        }

        @media (max-width: 768px) {
          .social-sidebar {
            display: none;
          }
        }
      `}</style>

      <div className="social-sidebar">
        <div className="social-container">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label={social.label}
              style={
                {
                  "--hover-bg": social.hoverBg,
                  "--border-color": social.borderColor,
                } as React.CSSProperties & Record<string, string>
              }
            >
              <Image
                src={social.src}
                alt={social.label}
                width={28}
                height={28}
                className="gif-icon"
                unoptimized
              />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

export default SideNavbar;
