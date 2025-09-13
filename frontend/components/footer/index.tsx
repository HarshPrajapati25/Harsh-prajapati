import React from "react";
import { FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">About</h3>
          <p className="text-sm leading-relaxed">
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia, there live the blind texts.
          </p>
          <div className="flex gap-3 mt-4">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-yellow-500 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-yellow-500 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-yellow-500 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Links</h3>
          <ul className="space-y-2">
            <li>→ Home</li>
            <li>→ About</li>
            <li>→ Services</li>
            <li>→ Projects</li>
            <li>→ Contact</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
          <ul className="space-y-2">
            <li>→ Web Design</li>
            <li>→ Web Development</li>
            <li>→ Business Strategy</li>
            <li>→ Data Analysis</li>
            <li>→ Graphic Design</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">
            Have a Questions?
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <FaMapMarkerAlt /> D-102 Shajand Sky, Ghandinagar
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt /> +91 9157783225
            </li>
            <li className="flex items-center gap-3">
              <FaEnvelope /> harshp2583@gmail.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
        Copyright ©2025 All rights reserved | This template is made with ❤️ by
        Colorlib
      </div>
    </footer>
  );
}

export default Footer;
