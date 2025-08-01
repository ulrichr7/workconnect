import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    location: "",
    bio: "",
    skills: "",  // added skills here as you use it in textarea
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setEditing(false);
    // In future: send updated data to backend here
    navigate("/jobs");
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 px-6">
      <div className="bg-white shadow-lg rounded-xl p-6 text-center">
        <h2 className="text-2xl font-bold mb-6 text-center">Create a Profile</h2> {/* Title added */}

        {editing || !user.fullName ? (
          <div className="space-y-4">
            {/* Input fields for profile creation */}
            <input
              type="text"
              name="fullName"
              value={user.fullName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="Full Name"
            />
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="Email"
            />
            <input
              type="text"
              name="location"
              value={user.location}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="Location"
            />
            <textarea
              name="skills"
              value={user.skills}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md"
              placeholder="Skills and Experience"
            />
            <div className="flex justify-center gap-3">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={() => setEditing(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-800">{user.fullName}</h2>
            <p className="text-gray-600">{user.location}</p>
            <p className="text-gray-600">{user.email}</p>
            <p className="mt-3 text-gray-700">{user.bio}</p>
            <button
              className="mt-4 px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
            <p className="mt-4 text-gray-500 italic text-sm">
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default Profile;