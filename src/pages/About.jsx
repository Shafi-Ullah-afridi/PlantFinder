import React from "react";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";

const About = () => {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-green-50 py-16 px-6 md:px-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-green-700 mb-4">
          About Plant Finder
        </h1>
        <p className="text-gray-700 max-w-3xl mx-auto text-lg">
          Your ultimate companion for discovering, learning, and caring for
          plants — from lush indoor greenery to vibrant outdoor gardens.
        </p>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6 md:px-20 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <img
            src={assets.header_image}
            alt="Plants"
            className="rounded-2xl shadow-lg object-cover w-full h-80"
          />
          <div>
            <h2 className="text-3xl font-bold text-green-700 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-700 leading-relaxed">
              At Plant Finder, our mission is simple: make plant discovery easy
              and fun. With access to over 10,000 species, you can explore plant
              types, learn care tips, and choose the perfect green friend for
              your home or garden.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Whether you're a beginner plant parent or a seasoned gardener, we
              give you the tools and information to help your plants thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-green-50 py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center text-green-700 mb-10">
          Why Choose Us?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              Huge Plant Database
            </h3>
            <p className="text-gray-600">
              Explore thousands of indoor and outdoor plant species with
              detailed descriptions and care instructions.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              Easy Search & Filters
            </h3>
            <p className="text-gray-600">
              Quickly find plants by name, category, or growing environment.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-green-600 mb-3">
              Learn & Grow
            </h3>
            <p className="text-gray-600">
              Get tips and tricks for plant care, watering, and sunlight needs
              to keep your plants happy.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-green-600 text-white py-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Start Your Plant Journey</h2>
        <p className="max-w-2xl mx-auto mb-6">
          Discover new plants, learn how to care for them, and make your space
          greener today.
        </p>
        <a
          href="/"
          className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
        >
          Explore Plants
        </a>
      </section>
    </div>
  );
};

export default About;
