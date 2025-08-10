import React from "react";
import Navbar from "../components/Navbar";

const Contact = () => {
  return (
    <div>
      <Navbar />

      {/* Header Section */}
      <div className="bg-green-100 py-12 px-4 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800">
          Contact Us
        </h1>
        <p className="text-green-700 mt-2 max-w-xl mx-auto">
          Have a question or feedback? We'd love to hear from you! Fill out the form
          below or reach us via email or phone.
        </p>
      </div>

      {/* Contact Form Section */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white shadow-lg rounded-2xl p-6 md:p-10">
          <form className="space-y-5">
            <div>
              <label className="block font-medium text-gray-700">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-400 focus:outline-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="mt-10 text-center">
          <p className="text-gray-600">
            📧 Email: <span className="text-green-700">support@plantfinder.com</span>
          </p>
          <p className="text-gray-600">
            📞 Phone: <span className="text-green-700">+92 3029659305</span>
          </p>
          <p className="text-gray-600">📍 Address: Peshawar, Pakistan</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
