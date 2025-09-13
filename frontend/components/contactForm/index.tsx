import React from "react";

function ContactForm() {
  const ProfilePhoto = "/images/HP.png";
  return (
    <section className="px-6 py-16 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left: Profile Image */}
        <div className="flex justify-center">
          <img
            src={ProfilePhoto} // replace with your image
            alt="Profile"
            className="w-80 h-auto rounded-xl shadow-lg"
          />
        </div>

        {/* Right: Form */}
        <div className="bg-gray-50 p-8 rounded-lg shadow-md">
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="text"
              placeholder="Subject"
              className="border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <textarea
              rows={5}
              placeholder="Message"
              className="border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            ></textarea>
            <button
              type="submit"
              className="bg-yellow-400 text-black font-bold py-3 px-6 rounded-full shadow-md hover:bg-yellow-500 transition"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
