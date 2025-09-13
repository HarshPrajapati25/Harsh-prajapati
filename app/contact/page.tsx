import React from "react";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import ContactForm from "@/frontend/components/contactForm";

function ContactPage() {
  const contacts = [
    {
      title: "ADDRESS",
      detail: "D-102, Shajand Sky, Gandhinagar, Gujarat, India",
      icon: <MapPin className="w-6 h-6 text-yellow-500" />,
    },
    {
      title: "CONTACT NUMBER",
      detail: "+91 9157783225",
      icon: <Phone className="w-6 h-6 text-yellow-500" />,
    },
    {
      title: "EMAIL ADDRESS",
      detail: "harshp2583@gmail.com",
      icon: <Mail className="w-6 h-6 text-yellow-500" />,
    },
    {
      title: "WEBSITE",
      detail: "yoursite.com",
      icon: <Globe className="w-6 h-6 text-yellow-500" />,
    },
  ];

  return (
    <section className="px-6 py-16 text-center max-w-7xl mx-auto">
      {/* Title with background */}
      <div className="relative mb-6">
        <h2 className="text-4xl font-extrabold uppercase relative z-10">
          Contact Me
        </h2>
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-7xl font-extrabold text-gray-600 opacity-10 select-none">
          Contact
        </span>
      </div>

      {/* Subtitle */}
      <p className="text-gray-400 max-w-2xl mx-auto mb-12">
        Far far away, behind the word mountains, far from the countries Vokalia
        and Consonantia
      </p>

      {/* Contact Info Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {contacts.map((contact, index) => (
          <div key={index} className="flex flex-col items-center">
            {/* Icon circle */}
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-900 mb-4">
              {contact.icon}
            </div>
            {/* Title */}
            <h3 className="font-bold uppercase text-white mb-2">
              {contact.title}
            </h3>
            {/* Details */}
            <p className="text-gray-400 text-sm max-w-[200px]">
              {contact.detail}
            </p>
          </div>
        ))}
      </div>
      <ContactForm/>
    </section>
  );
}

export default ContactPage;
