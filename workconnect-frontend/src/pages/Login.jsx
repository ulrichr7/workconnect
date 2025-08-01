import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import api from "../api"; // ✅ Axios instance for backend calls

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const fromSignup = location.state?.fromSignup;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token); // ✅ Save JWT token
      setMessage("✅ Login successful!");
      navigate("/profile"); // ✅ Redirect on success
    } catch (err) {
      setMessage(
        "❌ " + (err.response?.data?.message || "Login failed. Try again.")
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {fromSignup && (
          <div className="mb-4 text-green-600 text-sm text-center">
            Signup successful! Please log in to continue.
          </div>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 mb-4 border rounded"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Log in
        </button>

        <p className="text-sm text-center mt-4 text-red-500">{message}</p>

        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </form>

      <footer className="text-center py-4 text-gray-600 text-sm mt-6">
        © 2025 WorkConnect Rwanda. All rights reserved.
      </footer>
    </div>
  );
};

export default Login;