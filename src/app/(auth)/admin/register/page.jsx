"use client";

import axios from "axios";
import React, { useState } from "react";

const Page = () => {
  const [adminData, setAdminData] = useState({
    name: "",
    email: "",
    password: "",
    number: "",
  });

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
        "http://localhost:5000/api/admin/createAdmin",
        adminData,
      );

      if (response.data.success) {
        alert("Admin Registered Successfully");
      }
    } catch (err) {
      console.log("Error while registering admin", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute w-[450px] h-[450px] bg-red-600 rounded-full blur-[160px] opacity-20 top-0 left-0"></div>
      <div className="absolute w-[350px] h-[350px] bg-purple-600 rounded-full blur-[140px] opacity-20 bottom-0 right-0"></div>

      {/* Card */}
      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="bg-red-600 px-5 py-2 rounded-full text-white font-bold tracking-wider shadow-lg">
            ADMIN REGISTER
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Create Admin
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Register a new administrator account
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-5">
            <label className="block text-gray-200 mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={adminData.name}
              onChange={handleChange}
              placeholder="Enter admin name"
              className="w-full bg-white/10 border border-gray-500 text-white placeholder-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-gray-200 mb-2 font-medium">
              Admin Email
            </label>

            <input
              type="email"
              name="email"
              value={adminData.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              className="w-full bg-white/10 border border-gray-500 text-white placeholder-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-gray-200 mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={adminData.password}
              onChange={handleChange}
              placeholder="Create password"
              className="w-full bg-white/10 border border-gray-500 text-white placeholder-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Secret Key */}
          <div className="mb-6">
            <label className="block text-gray-200 mb-2 font-medium">
              Phone Number
            </label>

            <input
              type="mobile"
              name="number"
              value={adminData.number}
              onChange={handleChange}
              placeholder="Enter admin secret key"
              className="w-full bg-white/10 border border-gray-500 text-white placeholder-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-bold text-lg tracking-wide transition duration-300 shadow-lg"
          >
            Register Admin
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{" "}
          <a
            href="/admin/login"
            className="text-red-400 hover:underline cursor-pointer"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Page;
