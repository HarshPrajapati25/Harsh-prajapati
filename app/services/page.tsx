"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import webdesign from "../../public/assets/web-design.gif";
import Link from "next/link";

function ServicesPage() {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [typedText, setTypedText] = useState("");

  const fullText = "Services";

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

  const services = [
    {
      id: 1,
      title: "Backend Architecture",
      subtitle: "Scalable APIs & Services",
      icon: webdesign,
      description:
        "Designing REST and GraphQL systems with production-grade performance, caching, queueing, and clean domain boundaries.",
      features: [
        "REST & GraphQL APIs",
        "Redis Caching",
        "RabbitMQ Workflows",
        "Query Optimization",
      ],
    },
    {
      id: 2,
      title: "AI Integrations",
      subtitle: "LLM & Media Pipelines",
      icon: webdesign,
      description:
        "Building Python and AI-powered features including image processing, vendor search, analytics automation, and streaming workflows.",
      features: [
        "Gemini Integrations",
        "ChatGPT-4o Workflows",
        "Image Processing APIs",
        "Analytics Automation",
      ],
    },
    {
      id: 3,
      title: "Cloud Delivery",
      subtitle: "Reliable Production Systems",
      icon: webdesign,
      description:
        "Shipping secure, cloud-connected products with AWS services, authentication, payments, storage pipelines, and real-time communication.",
      features: [
        "AWS S3 Pipelines",
        "Stripe Integrations",
        "OAuth & KYC Flows",
        "WebSocket Systems",
      ],
    },
  ];

  return (
    <>
      <style jsx>{`
        .typing-animation {
          border-right: 3px solid #ffa500;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 50% { border-color: transparent; }
          51%, 100% { border-color: #ffa500; }
        }
      `}</style>
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e]">
        <div className="relative z-10 pt-24 px-6 lg:px-16 py-16 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-7xl font-black mb-6 bg-gradient-to-r from-white to-orange-500 bg-clip-text text-transparent drop-shadow-[0_4px_8px_rgba(255,165,0,0.3)] typing-animation">
              {typedText}
            </h1>

            <div className="w-20 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded mx-auto mb-8"></div>

            <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
              <p className="text-gray-300 text-lg leading-relaxed">
                I specialize in backend engineering for production products, with
                hands-on experience in distributed APIs, event-driven systems, AI
                integrations, and cloud-based delivery for FinTech, Healthcare,
                and commerce platforms.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                onMouseEnter={() => setActiveCard(service.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`
                  p-9 rounded-3xl cursor-pointer relative overflow-hidden
                  bg-black/40 backdrop-blur-2xl border border-white/10
                  transition-all duration-700 ease-[cubic-bezier(0.175,0.885,0.32,1.275)]
                  hover:-translate-y-5 hover:border-orange-400/50 hover:shadow-[0_30px_60px_rgba(0,0,0,0.4),0_0_50px_rgba(255,165,0,0.1)]
                  flex flex-col
                  ${
                    activeCard === service.id
                      ? "scale-[1.03] -translate-y-4 border-orange-400/80 shadow-[0_40px_80px_rgba(0,0,0,0.5),0_0_100px_rgba(255,165,0,0.3)]"
                      : ""
                  }
                `}
              >
                <div className="inline-block p-5 rounded-2xl mb-5 bg-gradient-to-br from-orange-400 to-red-400">
                  <Image src={service.icon} alt={service.title} width={60} height={60} />
                </div>

                <h3 className="text-white text-2xl font-bold">{service.title}</h3>
                <p className="text-orange-400 mt-1 mb-4 font-medium">{service.subtitle}</p>

                <div className="w-12 h-0.5 bg-gradient-to-r from-orange-400 to-red-500 mb-6"></div>

                <p className="text-gray-300 text-sm leading-7 mb-7 flex-1">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-3 pt-5 border-t border-white/8">
                  {service.features.map((feature, index) => (
                    <div
                      key={index}
                      className="text-gray-300 text-sm px-4 py-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-orange-400/10 hover:border-orange-400/30 transition"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-orange-400 to-red-500">
              <Link
                href="/#contact"
                className="bg-black text-white font-bold text-lg px-16 py-4 rounded-full inline-flex justify-center items-center"
              >
                Let&apos;s Work Together
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ServicesPage;
