import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold text-blue-600">
        <Link to="/">WorkConnect Rwanda</Link>
      </h1>
      <div className="space-x-6">
        <Link to="/" className="hover:text-blue-500">Home</Link>
        <Link to="/jobs" className="hover:text-blue-500">Jobs</Link>
        <Link to="/profile" className="hover:text-blue-500">Profile</Link>
        <Link to="/login" className="hover:text-blue-500">Login</Link>
        <Link to="/post-job" className="text-blue-500 hover:underline">Post a Job</Link>

      </div>
    </nav>
  );
};

export default Navbar;
