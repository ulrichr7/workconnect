import React from "react"; 
import { Link } from "react-router-dom";

const jobs = [
  {
    name: "Frontend Developer",
    title: "Frontend Developer",
    company: "TechBridge Ltd",
    location: "Kigali, Rwanda",
    description: "Build modern interfaces using React and Tailwind CSS.",
  },
  {
    name: "Graphic Designer",
    title: "Graphic Designer",
    company: "Creative Studios",
    location: "Musanze, Rwanda",
    description: "Design digital assets for social media and branding.",
  },
  {
    name: "Digital Marketing Intern",
    title: "Digital Marketing Intern",
    company: "MarketUp Agency",
    location: "Remote",
    description: "Assist in SEO and social media campaigns.",
  },
  {
    name: "Pastry Chef",
    title: "Pastry Chef",
    company: "Grand Legacy Hotel",
    location: "Kigali, Rwanda",
    description: "Design and produce artisan pastries and confections.",
  },
  {
    name: "Mechanical Engineer",
    title: "Mechanical Engineer",
    company: "Kaze Insights Co.",
    location: "Rubavu, Rwanda",
    description: "Inspect components and report performance data.",
  },
  {
    name: "Call Center Agent",
    title: "Call Center Agent",
    company: "CCI RWANDA.",
    location: "Kigali, Rwanda",
    description: "Deliver excellent service and maintain customer satisfaction.",
  },
];

const JobBoard = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="max-w-5xl mx-auto mt-10 px-4 flex-grow">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Available Jobs
        </h1>
        <div className="grid gap-6">
          {jobs.map((job) => (
            <div
              key={job.name}
              className="bg-white shadow-md rounded-lg p-6 border hover:border-blue-500 transition-all"
            >
              <h2 className="text-xl font-semibold text-gray-900">{job.title}</h2>
              <p className="text-gray-600">
                {job.company} – {job.location}
              </p>
              <p className="mt-2 text-gray-700">{job.description}</p>

              <Link
                to={`/apply/${job.name}`}
                className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Apply
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-4 mt-10 border-t">
        <p className="text-sm text-gray-600">
          © 2025 WorkConnect Rwanda. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default JobBoard;