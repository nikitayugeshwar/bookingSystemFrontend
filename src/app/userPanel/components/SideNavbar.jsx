"use client";

import Link from "next/link";
import {
  House,
  CalendarDays,
  Wrench,
  User,
  Settings,
  HeartHandshake,
  LogOut,
} from "lucide-react";

const SideNavbar = () => {
  return (
    <div className="w-[270px] min-h-screen bg-gradient-to-b from-blue-700 to-blue-900 text-white flex flex-col shadow-2xl">
      {/* Logo */}
      <div className="p-7 border-b border-white/20">
        <h1 className="text-3xl font-bold tracking-wide">BookEase</h1>

        <p className="text-blue-100 text-sm mt-2">User Dashboard</p>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <Link
          href="/user/dashboard"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <House size={22} className="group-hover:scale-110 transition-all" />

          <span className="font-medium">Dashboard</span>
        </Link>

        <Link
          href="/user/bookings"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <CalendarDays
            size={22}
            className="group-hover:scale-110 transition-all"
          />

          <span className="font-medium">My Bookings</span>
        </Link>

        <Link
          href="/userPanel/service"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <Wrench size={22} className="group-hover:scale-110 transition-all" />

          <span className="font-medium">Services</span>
        </Link>

        <Link
          href="/user/support"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <HeartHandshake
            size={22}
            className="group-hover:scale-110 transition-all"
          />

          <span className="font-medium">Support</span>
        </Link>

        <Link
          href="/user/profile"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <User size={22} className="group-hover:scale-110 transition-all" />

          <span className="font-medium">Profile</span>
        </Link>

        <Link
          href="/user/settings"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <Settings
            size={22}
            className="group-hover:scale-110 transition-all"
          />

          <span className="font-medium">Settings</span>
        </Link>
      </div>

      {/* Logout */}
      <div className="p-5 border-t border-white/20">
        <button className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 py-4 rounded-2xl font-semibold transition-all duration-300">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default SideNavbar;
