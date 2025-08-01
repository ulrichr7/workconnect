import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Navbar */}
      <nav className="bg-blue-600 shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">WorkConnect Rwanda</h1>
        <div className="space-x-6">
          <Link to="/" className="text-white hover:text-blue-300 transition">
            Home
          </Link>
          <Link to="/jobs" className="text-white hover:text-blue-300 transition">
            Jobs
          </Link>
          <Link to="/profile" className="text-white hover:text-blue-300 transition">
            Profile
          </Link>
          <Link to="/login" className="text-white hover:text-blue-300 transition">
            Log in / Sign up
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-16 px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          Connecting Rwandans to Jobs & Opportunities
        </h2>
        <p className="max-w-xl mx-auto text-lg mb-6 text-gray-700">
          WorkConnect helps you find your next job, freelance gig, or hiring opportunity — all in one place.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link
            to="/jobs"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            View Jobs
          </Link>
          <Link
            to="/signup"
            className="bg-white text-blue-700 border border-blue-600 px-6 py-3 rounded-xl hover:bg-blue-50 transition"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12 px-6 text-center">
        <h3 className="text-2xl font-semibold mb-6 text-gray-900">How It Works</h3>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          <Link
            to="/signup"
            className="bg-gray-400 text-white px-6 py-6 rounded-xl hover:bg-gray-600 transition w-full md:w-64"
          >
            <h4 className="font-bold text-lg mb-2">1. Create a Profile</h4>
            <p>Tell us about your skills and goals.</p>
          </Link>

          <Link
            to="/jobs"
            className="bg-gray-400 text-white px-6 py-6 rounded-xl hover:bg-gray-600 transition w-full md:w-64"
          >
            <h4 className="font-bold text-lg mb-2">2. Browse Jobs</h4>
            <p>See available jobs or freelance gigs.</p>
          </Link>

          <Link
            to="/apply/Frontend Developer"
            className="bg-gray-400 text-white px-6 py-6 rounded-xl hover:bg-gray-600 transition w-full md:w-64"
          >
            <h4 className="font-bold text-lg mb-2">3. Get Connected</h4>
            <p>Apply and get hired — it’s that easy.</p>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-4 mt-8">
        <p className="text-sm text-gray-600">© 2025 WorkConnect Rwanda</p>
      </footer>
    </div>
  );
};

export default Home;