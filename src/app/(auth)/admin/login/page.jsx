"use client";
import axios from "axios";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const Page = () => {
  const [adminData, setAdminData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdminData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/admin/loginAdmin",
        adminData,
        { withCredentials: true },
      );

      if (response.data.success) {
        alert("Login Successful");
        router.push("/adminPanel");
        console.log(response.data.data);
      }
    } catch (err) {
      console.log("Error while login", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      {/* Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-red-600 rounded-full blur-[150px] opacity-20 top-10 left-10"></div>
      <div className="absolute w-[300px] h-[300px] bg-blue-600 rounded-full blur-[120px] opacity-20 bottom-10 right-10"></div>

      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8">
        {/* Admin Badge */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-600 text-white px-5 py-2 rounded-full font-semibold tracking-wide shadow-lg">
            ADMIN PANEL
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Welcome Admin
        </h1>

        <p className="text-gray-300 text-center mb-8">
          Secure login to manage the system
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-5">
            <label className="block text-gray-200 mb-2 font-medium">
              Admin Email
            </label>

            <input
              type="email"
              name="email"
              onChange={handleChange}
              placeholder="Enter admin email"
              className="w-full bg-white/10 border border-gray-500 text-white placeholder-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-gray-200 mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full bg-white/10 border border-gray-500 text-white placeholder-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Remember */}
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center gap-2 text-gray-300 text-sm">
              <input type="checkbox" />
              Remember me
            </label>

            <p className="text-sm text-red-400 hover:underline cursor-pointer">
              Forgot Password?
            </p>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold text-lg tracking-wide transition duration-300 shadow-lg"
          >
            Admin Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Don’t have an account?{" "}
          <a
            href="/admin/register"
            className="text-red-400 cursor-pointer hover:underline"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Page;
