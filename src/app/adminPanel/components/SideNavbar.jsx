"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  Wrench,
  UserCog,
  LogOut,
  Settings,
} from "lucide-react";

const SideNavbar = () => {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/admin/logout",
        {},
        { withCredential: true },
      );
      if (response.data.success) {
        alert(response.data.message);
        router.push("/admin/login");
      }
    } catch (error) {
      console.log("error while admin logout", error);
    }
  };

  return (
    <div className="w-[280px] min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white flex flex-col shadow-2xl">
      {/* Logo */}
      <div className="p-7 border-b border-gray-800">
        <h1 className="text-3xl font-bold tracking-wide">Admin Panel</h1>

        <p className="text-gray-400 text-sm mt-2">Booking Management System</p>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <Link
          href="/admin/dashboard"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <LayoutDashboard
            size={22}
            className="group-hover:scale-110 transition-all"
          />

          <span className="font-medium">Dashboard</span>
        </Link>

        <Link
          href="/admin/bookings"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <CalendarCheck
            size={22}
            className="group-hover:scale-110 transition-all"
          />

          <span className="font-medium">Bookings</span>
        </Link>

        <Link
          href="/adminPanel/service"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <Wrench size={22} className="group-hover:scale-110 transition-all" />

          <span className="font-medium">Services</span>
        </Link>

        <Link
          href="/adminPanel/technicians"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <UserCog size={22} className="group-hover:scale-110 transition-all" />

          <span className="font-medium">Technicians</span>
        </Link>

        <Link
          href="/admin/users"
          className="flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
        >
          <Users size={22} className="group-hover:scale-110 transition-all" />

          <span className="font-medium">Users</span>
        </Link>

        <Link
          href="/admin/settings"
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
      <div className="p-5 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 py-4 rounded-2xl font-semibold transition-all duration-300"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
};

export default SideNavbar;
