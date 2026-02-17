import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    if (!email || !password) {
      setMessage("Please enter both email and password");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/login", { email, password });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      setUser(res.data.user);

      setMessage("Login successful!");
    } catch (err) {
      if (err.response) setMessage(err.response.data.message || "Login failed");
      else setMessage("Server error. Try again later.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        {message && (
          <p className={`text-center mb-4 font-medium ${user ? "text-green-500" : "text-red-500"}`}>
            {message}
          </p>
        )}

        {user ? (
          <div className="text-center">
            <p className="text-lg font-semibold">Welcome, {user.name}!</p>
            <p className="text-gray-600">Email: {user.email}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 rounded-lg text-white font-semibold ${
                loading ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;



//handle submit is called when user clicks login
//e.PreventDefault prevents the page from refreshing
//setMessages("") clears previous messages
//setLoading(true) shows login process has started
//setLoading(false) stops the loading state
//localStorage is a special storage in roswer which saves data even after you close tab or browser
//.setItem("user"....) means we are storing something into key called users
//res.data.user is the user information you get from server after loggin in
//JSON.stringify turns object into string so you can save it
//JSON.parse turns string into object
//placeholder = "Email" means box shows email until users something
//onChange runs everytime when user typein the input
//e.target.value means the current text user typed
//(e) => setEmail(e.target.value) updates the state with new value
//required ensures that field is not empty





//call stack means javascript can only do one thing at a time and does it one by one
//Event Loop helps javascript handles things like timer, api call, event 

//promises has 3 states, pending, fulfilled and rejected, it's used in api call, login database queries
//
