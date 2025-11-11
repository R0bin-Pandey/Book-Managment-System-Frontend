import React, { useState, useEffect } from "react";
import API from "../api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("buyer");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [errors, setErrors] = useState({ name: "", email: "" });
  const [isValid, setIsValid] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Validation realtime
  useEffect(() => {
    const nameError = name.trim() === "" ? "Enter your name" : "";
    const emailError =
      email.trim() === ""
        ? "Enter your email"
        : !email.endsWith("@gmail.com")
        ? "Enter a valid Gmail"
        : "";

    setErrors({ name: nameError, email: emailError });
    setIsValid(nameError === "" && emailError === "");
  }, [name, email]);

  const handleLogin = () => {
    if (!isValid) return;

    API.post("/auth/register", { name, email, role })
      .then((res) => {
        login(res.data);
        navigate("/");
      })
      .catch((err) => alert(err.response?.data?.error || err.message));
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative transition-all duration-700"
      style={{
        background: `linear-gradient(135deg, ${bgColor}, #fdf6f0)`,
      }}
    >
      {/* Fullscreen Color Picker */}
      <div className="absolute top-6 right-6 flex items-center gap-2 bg-white/80 p-2 rounded-xl shadow-lg backdrop-blur-sm z-20">
        <label className="font-semibold text-gray-700 text-sm">Background:</label>
        <select
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
          className="px-3 py-2 border rounded-md shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        >
          <option value="#fef2f2">Light Red</option>
          <option value="#ecfdf5">Light Green</option>
          <option value="#fef9c3">Light Yellow</option>
          <option value="#e0f2fe">Light Blue</option>
          <option value="#ffffff">White</option>
          <option value="#f0e5de">Pink-Beige</option>
        </select>
      </div>

      {/* Card Container */}
      <div className="flex flex-col md:flex-row w-full max-w-6xl shadow-2xl rounded-3xl overflow-hidden bg-white/90 backdrop-blur-lg animate-fadeIn">
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center items-center md:w-1/2 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 text-white p-12">
          <h1 className="text-6xl font-extrabold mb-6 drop-shadow-lg animate-pulse">📚 BookStore</h1>
          <p className="text-lg max-w-lg text-center leading-relaxed">
            Connect buyers and sellers in one platform. <br />
            <span className="font-semibold text-yellow-200">Robin Pandey</span> welcomes you 🚀
          </p>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white rounded-3xl md:rounded-l-none shadow-2xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Login / Register</h2>

          <div className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-5 py-4 border rounded-2xl focus:outline-none shadow-sm transition transform hover:scale-[1.02] ${
                  errors.name ? "border-red-500" : name ? "border-green-500" : "border-gray-300"
                }`}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-5 py-4 border rounded-2xl focus:outline-none shadow-sm transition transform hover:scale-[1.02] ${
                  errors.email ? "border-red-500" : email ? "border-green-500" : "border-gray-300"
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-5 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-pink-400 outline-none shadow-sm text-gray-700 transition"
            >
              <option value="buyer">🛒 Buyer</option>
              <option value="seller">🏪 Seller</option>
            </select>

            <button
              onClick={handleLogin}
              disabled={!isValid}
              className={`w-full py-4 rounded-2xl font-bold shadow-lg transition transform hover:scale-105 text-lg ${
                isValid
                  ? "bg-green-500 text-green hover:shadow-xl"
                  : "bg-green-400 text-green-600 cursor-not-allowed"
              }`}
            >
              🚀 Continue
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-8">
            Made with ❤️ by <span className="font-bold text-pink-500">Robin Pandey</span>
          </p>
        </div>
      </div>
    </div>
  );
}
