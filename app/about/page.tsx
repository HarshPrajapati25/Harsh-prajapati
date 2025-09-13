import { Button } from "antd";

function AboutPage() {

  const ProfilePhoto = "/images/HP.png";
  return (
    <section className="flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-16 max-w-6xl mx-auto">
      {/* Left: Profile Image */}
      <div className="flex-shrink-0">
        <img
          src={ProfilePhoto} // Replace with your image path
          alt="Profile"
          className="w-72 h-72 object-cover rounded-2xl border-4 border-yellow-400 shadow-xl"
        />
      </div>

      {/* Right: About Content */}
      <div className="flex flex-col text-left">
        {/* Title with faint background */}
        <div className="relative mb-8">
          <h2 className="text-4xl md:text-5xl font-extrabold uppercase relative z-10 text-black">
            About Me
          </h2>
          <span className="absolute -top-3 left-0 text-7xl md:text-8xl font-extrabold text-gray-300 opacity-10 select-none">
            About
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-gray-600 max-w-2xl leading-relaxed mb-6">
          I'm a passionate <span className="text-yellow-500 font-semibold">Web Developer</span> 
          with a strong focus on building modern, scalable, and user-friendly 
          applications. My journey in tech started with curiosity and has grown 
          into a career where I constantly challenge myself to learn and create. 
          I enjoy transforming ideas into reality through clean and efficient code.
        </p>

        {/* Details */}
        <ul className="space-y-3 text-lg">
          <li>
            <strong className="text-black">Name:</strong>{" "}
            <span className="text-gray-700">Harsh Prajapati</span>
          </li>
          <li>
            <strong className="text-black">Date of birth:</strong>{" "}
            <span className="text-gray-700">August 25, 2003</span>
          </li>
          <li>
            <strong className="text-black">Address:</strong>{" "}
            <span className="text-gray-700">Gandhinagar, Gujarat, India</span>
          </li>
          <li>
            <strong className="text-black">Zip code:</strong>{" "}
            <span className="text-gray-700">382481</span>
          </li>
          <li>
            <strong className="text-black">Email:</strong>{" "}
            <span className="text-gray-700">harshp2583@gmail.com</span>
          </li>
          <li>
            <strong className="text-black">Phone:</strong>{" "}
            <span className="text-gray-700">+91 9157783225</span>
          </li>
        </ul>

        {/* Projects Completed */}
        <div className="mt-6 text-lg font-semibold">
          <span className="text-yellow-500 text-2xl">12+</span>{" "}
          <span className="text-gray-800">Projects Completed</span>
        </div>

        {/* Download CV Button */}
        <div className="mt-6">
          <Button
            type="default"
            className="!bg-yellow-400 !rounded-full !px-8 !py-2 !font-bold !text-black hover:!bg-yellow-500 hover:scale-105 transition-transform duration-300"
          >
            Download CV
          </Button>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
