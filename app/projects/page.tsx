import React from "react";

function ProjectsPage() {
  const projects = [
    {
      title: "Backend Focused Hospital Management",
      img: "/projects/Hospital Management.jpg", // replace with your image
    },
    {
      title: "Backend Focused E-commerce Platform",
      img: "/projects/Ecommerce.webp",
    },
    {
      title: "TextUtils using ReactJS",
      img: "/projects/Textutils.png",
    },
    {
      title: "Local Chat Application With Node.js",
      img: "/projects/chat-app.png",
    },
    {
      title: "Love Calculator Using Python",
      img: "/projects/love-calculator.png",
    },
    {
      title: "Frontend Gym WebApp Using HTML-CSS-JavaScript",
      img: "/projects/gym-webapp.jpg",
    },
  ];

  const stats = [
    { number: "100", label: "Awards" },
    { number: "12", label: "Complete Projects" },
    { number: "30", label: "Experience Month" },
    { number: "500", label: "Cups of coffee" },
  ];

  return (
    <section className="px-6 py-16 text-center max-w-7xl mx-auto">
      {/* Title with background text */}
      <div className="relative mb-10">
        <h2 className="text-4xl font-extrabold uppercase relative z-10">
          Our Projects
        </h2>
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-7xl font-extrabold text-gray-600 opacity-10 select-none">
          Projects
        </span>
      </div>

      {/* Subtitle */}
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        Far far away, behind the word mountains, far from the countries Vokalia
        and Consonantia
      </p>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
        {projects.map((project, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
          >
            <img
              src={project.img}
              alt={project.title}
              className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
              <h3 className="text-white text-lg font-bold">{project.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-[#111] rounded-lg p-6 text-center shadow-md"
          >
            <h3 className="text-3xl font-extrabold text-yellow-500 mb-2">
              {stat.number}
            </h3>
            <p className="text-gray-300">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsPage;
