import React from "react";

const Contact = () => {
  return (
    <div className="bg-gray-50">

     
      {/* Contact Section */}

      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">

        {/* Contact Info */}

        <div>
          <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>

          <p className="text-gray-600 mb-6">
            If you have any questions about our products or orders,
            feel free to contact us anytime.
          </p>

          <div className="space-y-4">

            <p className="text-gray-700">
              📍 <span className="font-semibold">Location:</span> Ahmedabad, Gujarat, India
            </p>

            <p className="text-gray-700">
              📞 <span className="font-semibold">Phone:</span> +91 99999 9999
            </p>

            <p className="text-gray-700">
              📧 <span className="font-semibold">Email:</span> support@onlineshop.com
            </p>

            <p className="text-gray-700">
              🕒 <span className="font-semibold">Open:</span> 10 AM - 9 PM
            </p>

          </div>
        </div>

        {/* Contact Form */}

        <form className="bg-white p-8 rounded-xl shadow-lg space-y-4">

          <h3 className="text-2xl font-semibold mb-4">
            Send Message
          </h3>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          ></textarea>

          <button
            className="bg-black text-white px-6 py-3 rounded-lg w-full hover:bg-gray-800 transition"
          >
            Send Message
          </button>

        </form>

      </div>

      {/* Map Section */}

      
    </div>
  );
};

export default Contact;