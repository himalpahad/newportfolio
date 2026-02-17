// src/pages/Register.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import register from "../assets/register.png"; // background image

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUsers(storedUsers);
  }, []);

  const handleRegister = () => {
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    const userExists = users.some(
      (u) => u.username.toLowerCase() === username.toLowerCase()
    );

    if (userExists) {
      alert("Username already exists");
      return;
    }

    const newUsers = [...users, { username, password }];
    localStorage.setItem("users", JSON.stringify(newUsers));
    alert("Registration successful! Please login.");
    navigate("/login");
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-center bg-no-repeat bg-cover"
      style={{ backgroundImage: `url(${register})` }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/600 text-zinc-950"></div>

      {/* Form content */}
      <div className="relative flex flex-col items-center px-4 w-full max-w-sm">
   

        {/* Username Input */}
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}   //it updates the react state whenever users type in the input fields
          //e.target.value is something which users typed
          className="w-full max-w-sm p-3 mb-4 rounded placeholder-white bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-green-500 drop-shadow-md text-base sm:text-lg"
        />

        {/* Password Input */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full max-w-sm p-3 mb-4 rounded placeholder-white bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-green-500 drop-shadow-md text-base sm:text-lg"
        />

        {/* Register Button */}
        <button
          onClick={handleRegister}
          className="w-full max-w-sm bg-green-600 hover:bg-green-700 text-white font-bold p-3 rounded drop-shadow-md mb-4 text-base sm:text-lg"
        >
          Register
        </button>

        {/* Login Link */}
        <p className="text-white drop-shadow-md text-sm sm:text-base">
          Already have an account?{" "}
          <span
            className="text-blue-400 cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login here
          </span>
        </p>
      </div>
    </div>
  );
}
