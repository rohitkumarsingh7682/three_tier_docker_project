import axios from "axios";
import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/api/user/signup",
        {
          name,
          email,
          password,
        }
      );

      console.log(response.data);

      alert(response.data.message);

      // clear form
      setName("");
      setEmail("");
      setPassword("");

    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] px-4">

      {/* Form Box */}
      <form
        onSubmit={signup}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8"
      >

        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          Welcome 👋
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Create your account
        </p>

        <div className="flex flex-col gap-5">

          {/* Name */}
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-100 
            text-gray-800 placeholder-gray-500
            border border-gray-200 outline-none
            focus:ring-4 focus:ring-blue-200
            focus:border-blue-500
            transition duration-300 text-lg"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-100 
            text-gray-800 placeholder-gray-500
            border border-gray-200 outline-none
            focus:ring-4 focus:ring-purple-200
            focus:border-purple-500
            transition duration-300 text-lg"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-100 
            text-gray-800 placeholder-gray-500
            border border-gray-200 outline-none
            focus:ring-4 focus:ring-pink-200
            focus:border-pink-500
            transition duration-300 text-lg"
          />

          {/* Button */}
          <button
            type="submit"
            className="mt-3 bg-[#0f172a] text-white py-3 rounded-xl 
            text-lg font-semibold hover:bg-[#1e293b]
            transition duration-300 shadow-lg"
          >
            Sign Up
          </button>

        </div>
      </form>
    </div>
  );
}

export default App;