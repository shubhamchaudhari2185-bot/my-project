import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white min-h-screen">

      {/* Header */}
      <div className="text-center py-16 px-6">
        <h1 className="text-5xl font-extrabold mb-4 tracking-wide">
          Contact Us
        </h1>
        <p className="text-gray-300 max-w-xl mx-auto">
          We'd love to hear from you. Reach out for any queries or support.
        </p>
      </div>

      {/* Main Section */}
      <div className="max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-10">

        {/* Contact Info */}
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20">

          <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>

          <div className="space-y-6 text-gray-300">

            <div className="flex items-center gap-4 hover:translate-x-2 transition">
              <FaMapMarkerAlt className="text-xl text-green-400" />
              <p>Ahmedabad, Gujarat, India</p>
            </div>

            <div className="flex items-center gap-4 hover:translate-x-2 transition">
              <FaPhoneAlt className="text-xl text-blue-400" />
              <p>+91 99999 9999</p>
            </div>

            <div className="flex items-center gap-4 hover:translate-x-2 transition">
              <FaEnvelope className="text-xl text-pink-400" />
              <p>support@onlineshop.com</p>
            </div>

            <div className="flex items-center gap-4 hover:translate-x-2 transition">
              <FaClock className="text-xl text-yellow-400" />
              <p>10 AM - 9 PM</p>
            </div>

          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/20 space-y-5">

          <h3 className="text-2xl font-semibold mb-2">
            Send Message
          </h3>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-transparent border border-gray-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-300"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-transparent border border-gray-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-300"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full bg-transparent border border-gray-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-300"
          ></textarea>

          <button
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 py-3 rounded-lg font-semibold hover:scale-105 hover:shadow-lg transition duration-300"
          >
            Send Message 🚀
          </button>

        </form>
      </div>

      {/* Map Section */}
      <div className="max-w-6xl mx-auto px-6 pb-16">
        <div className="rounded-2xl overflow-hidden shadow-lg border border-white/20">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Ahmedabad&output=embed"
            className="w-full h-80 border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

    </div>
  );
};

export default Contact;