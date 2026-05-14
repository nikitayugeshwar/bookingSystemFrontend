// app/admin/dashboard/page.jsx

"use client";

import React from "react";

import { Users, CalendarCheck, IndianRupee, Wrench } from "lucide-react";

const page = () => {
  return (
    <div>
      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Dashboard Overview</h1>

        <p className="text-gray-500 mt-2">Monitor your business performance</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {/* Users */}
        <div className="bg-white p-6 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Users</p>

              <h2 className="text-4xl font-bold mt-3">1,250</h2>
            </div>

            <div className="bg-blue-100 p-5 rounded-2xl">
              <Users size={30} className="text-blue-600" />
            </div>
          </div>
        </div>

        {/* Bookings */}
        <div className="bg-white p-6 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Total Bookings</p>

              <h2 className="text-4xl font-bold mt-3">320</h2>
            </div>

            <div className="bg-green-100 p-5 rounded-2xl">
              <CalendarCheck size={30} className="text-green-600" />
            </div>
          </div>
        </div>

        {/* Revenue */}
        <div className="bg-white p-6 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Revenue</p>

              <h2 className="text-4xl font-bold mt-3 flex items-center">
                <IndianRupee size={30} />
                45K
              </h2>
            </div>

            <div className="bg-yellow-100 p-5 rounded-2xl">
              <IndianRupee size={30} className="text-yellow-600" />
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="bg-white p-6 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">Active Services</p>

              <h2 className="text-4xl font-bold mt-3">18</h2>
            </div>

            <div className="bg-purple-100 p-5 rounded-2xl">
              <Wrench size={30} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="mt-10 bg-white rounded-3xl shadow-md p-7">
        <div className="flex items-center justify-between mb-7">
          <h2 className="text-2xl font-bold text-gray-800">Recent Bookings</h2>

          <button className="bg-gray-900 text-white px-6 py-3 rounded-2xl hover:bg-black transition-all">
            View All
          </button>
        </div>

        <div className="space-y-5">
          <div className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl">
            <div>
              <h3 className="font-semibold text-lg">AC Repair Service</h3>

              <p className="text-gray-500 text-sm mt-1">
                Booked by Rahul Kumar
              </p>
            </div>

            <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-semibold">
              Completed
            </span>
          </div>

          <div className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl">
            <div>
              <h3 className="font-semibold text-lg">Refrigerator Repair</h3>

              <p className="text-gray-500 text-sm mt-1">Booked by Aman Singh</p>
            </div>

            <span className="bg-yellow-100 text-yellow-700 px-5 py-2 rounded-full text-sm font-semibold">
              Pending
            </span>
          </div>

          <div className="flex items-center justify-between bg-gray-50 p-5 rounded-2xl">
            <div>
              <h3 className="font-semibold text-lg">Washing Machine Service</h3>

              <p className="text-gray-500 text-sm mt-1">
                Booked by Priya Sharma
              </p>
            </div>

            <span className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">
              In Progress
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
