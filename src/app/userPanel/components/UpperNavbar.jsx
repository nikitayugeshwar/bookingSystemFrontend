"use client";

import React from "react";
import { Bell, Search, UserCircle2, Menu } from "lucide-react";

const UpperNavbar = () => {
  return (
    <div className="w-full h-[80px] bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu */}
        <button className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-all">
          <Menu size={24} className="text-gray-700" />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-800">User Dashboard</h1>

          <p className="text-sm text-gray-500 mt-1">Welcome back 👋</p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Search Box */}
        <div className="hidden md:flex items-center bg-gray-100 px-4 py-3 rounded-2xl w-[300px]">
          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search services..."
            className="bg-transparent outline-none ml-3 w-full text-sm"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-3 rounded-full hover:bg-gray-100 transition-all">
          <Bell size={22} className="text-gray-700" />

          <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 px-3 py-2 rounded-2xl transition-all">
          <UserCircle2 size={42} className="text-blue-700" />

          <div className="hidden md:block">
            <h2 className="text-sm font-semibold text-gray-800">Rahul Kumar</h2>

            <p className="text-xs text-gray-500">Premium User</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpperNavbar;
