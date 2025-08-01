import React, { useState } from "react";
import { useParams } from "react-router-dom";

const Apply = () => {
  const { jobId } = useParams(); // Get job ID from URL
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    coverLetter: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Application Submitted:", formData);
    alert("Application submitted successfully!");
    // Later: Send this to the backend
  };

  return (
    <div className="flex flex-col min-h-screen">
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded shadow flex-grow">
        <h2 className="text-2xl font-bold mb-4">Apply for: {jobId}</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Full Name</label>
            <input
              type="text"
              name="name"   
              className="w-full border px-3 py-2 rounded"
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Email Address</label>
            <input
              type="email"
              name="email"
              className="w-full border px-3 py-2 rounded"
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Cover Letter</label>
            <textarea
              name="coverLetter"
              className="w-full border px-3 py-2 rounded"
              rows="5"
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Submit Application
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 border-t mt-8">
        <p className="text-sm text-gray-600">
          © 2025 WorkConnect Rwanda. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Apply;   