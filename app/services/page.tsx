import React from "react";
import { Monitor, FlaskConical, Package } from "lucide-react"; // icons

function ServicePage() {
  const services = [
    {
      title: "Web Design",
      icon: <Monitor className="w-12 h-12 text-yellow-500 mx-auto" />,
    },
    {
      title: "Machine Learning - Python Developer",
      icon: <FlaskConical className="w-12 h-12 text-yellow-500 mx-auto" />,
    },
    {
      title: "Web Developer",
      icon: <Package className="w-12 h-12 text-yellow-500 mx-auto" />,
    },
  ];

  return (
    <section className="flex flex-col items-center text-center px-6 py-12">
      {/* Title */}
      <h2 className="text-4xl font-extrabold uppercase">Services</h2>
      <p className="text-gray-500 mt-2 max-w-xl">
        💡 I specialize in creating modern, user-friendly websites with clean
        design, developing scalable web applications, and building intelligent
        machine learning solutions using Python to deliver innovative and
        efficient digital experiences.
      </p>

      {/* Service Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 w-full max-w-5xl">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-gray-900 text-white rounded-2xl shadow-lg p-10 flex flex-col items-center justify-center hover:scale-105 transition-transform"
          >
            {service.icon}
            <div className="mt-6 text-lg font-semibold tracking-wide uppercase">
              {service.title}
            </div>
            <div className="w-10 h-[2px] bg-yellow-500 mt-3"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicePage;
