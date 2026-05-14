"use client";
import React from "react";
import { Bell, Search, UserCircle2 } from "lucide-react";

const UpperNavbar = () => {
  return (
    <div className="w-full h-[80px] bg-white border-b border-gray-200 px-8 flex items-center justify-between shadow-sm">
      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

        <p className="text-gray-500 text-sm mt-1">Welcome back, Admin 👋</p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-100 px-5 py-3 rounded-2xl w-[320px]">
          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search here..."
            className="bg-transparent outline-none ml-3 w-full text-sm"
          />
        </div>

        {/* Notification */}
        <button className="relative p-3 rounded-full hover:bg-gray-100 transition-all">
          <Bell size={24} className="text-gray-700" />

          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <UserCircle2 size={42} className="text-gray-700" />

          <div className="hidden md:block">
            <h2 className="text-sm font-semibold text-gray-800">Admin</h2>

            <p className="text-xs text-gray-500">Super Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpperNavbar;
