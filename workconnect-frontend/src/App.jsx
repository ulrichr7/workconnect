import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import JobBoard from "./pages/JobBoard";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Apply from "./pages/Apply";
import PostJob from "./pages/PostJob";

function App() {
  return (
    
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Jobs" element={<JobBoard />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/apply/:jobId" element={<Apply />} />
        <Route path="/post-job" element={<PostJob />} />

      </Routes>
    </Router>
  );
}

export default App;
