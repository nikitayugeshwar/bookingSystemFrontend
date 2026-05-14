"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Wrench,
  Users,
  ClipboardList,
  IndianRupee,
  Search,
  Bell,
} from "lucide-react";
import axios from "axios";

const Page = () => {
  const [serviceData, setServiceData] = useState([]);
  const [isdeleted, setIsDeleted] = useState(0);

  useEffect(() => {
    const fetchedServiceData = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/service/getAllService",
        );
        if (response.data.success) {
          setServiceData(response.data.data);
        }
      } catch (error) {
        console.log("error while fetching the service", error);
      }
    };
    fetchedServiceData();
  }, [isdeleted]);

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/service/deleteService/${id}`,
      );
      if (response.data.success) {
        setIsDeleted((prev) => prev + 1);
        alert(response.data.message);
      }
    } catch (error) {
      console.error(error.message);
      console.log("error while deleting service", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Topbar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Service Dashboard
          </h1>

          <p className="text-gray-500 mt-1">
            Manage all your services and bookings
          </p>
        </div>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="bg-white px-4 py-3 rounded-xl shadow flex items-center gap-2">
            <Search size={18} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search services..."
              className="outline-none bg-transparent"
            />
          </div>

          {/* Notification */}
          <button className="bg-white p-3 rounded-xl shadow hover:bg-gray-100 transition">
            <Bell size={20} />
          </button>

          {/* Add Service */}
          <Link
            href={"/adminPanel/service/addServices"}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg transition"
          >
            <Plus size={20} />
            Add Service
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-500 mb-2">Total Services</h2>

              <p className="text-4xl font-bold text-indigo-600">24</p>
            </div>

            <div className="bg-indigo-100 p-4 rounded-2xl">
              <ClipboardList className="text-indigo-600" size={30} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-500 mb-2">Bookings</h2>

              <p className="text-4xl font-bold text-green-600">120</p>
            </div>

            <div className="bg-green-100 p-4 rounded-2xl">
              <Wrench className="text-green-600" size={30} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-500 mb-2">Technicians</h2>

              <p className="text-4xl font-bold text-orange-500">15</p>
            </div>

            <div className="bg-orange-100 p-4 rounded-2xl">
              <Users className="text-orange-500" size={30} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-gray-500 mb-2">Revenue</h2>

              <p className="text-4xl font-bold text-red-500">₹45K</p>
            </div>

            <div className="bg-red-100 p-4 rounded-2xl">
              <IndianRupee className="text-red-500" size={30} />
            </div>
          </div>
        </div>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-2xl shadow p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Available Services
          </h2>

          <div className="flex items-center gap-3">
            <select className="border border-gray-300 px-4 py-2 rounded-xl outline-none">
              <option>All Categories</option>
              <option>Repair</option>
              <option>Installation</option>
              <option>Home Service</option>
            </select>

            <button className="border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white px-5 py-2 rounded-xl transition">
              View All
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="py-4">Service</th>
                <th className="py-4">Category</th>
                <th className="py-4">Price</th>
                <th className="py-4">Status</th>
                <th className="py-4">Bookings</th>
                <th className="py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {serviceData.map((service) => (
                <tr
                  key={service._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  {/* Service */}
                  <td className="py-5">
                    <div>
                      <h3 className="font-semibold">{service.serviceName}</h3>

                      <p className="text-sm text-gray-500">
                        {service.description}
                      </p>
                    </div>
                  </td>

                  {/* Category */}
                  <td>
                    <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm">
                      {service.category}
                    </span>
                  </td>

                  {/* Price */}
                  <td>₹{service.price}</td>

                  {/* Status */}
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        service.status === "Active"
                          ? "bg-green-100 text-green-600"
                          : service.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-600"
                      }`}
                    >
                      {service.status}
                    </span>
                  </td>

                  {/* Slots */}
                  <td>{service.serviceSlots?.length || 0} Slots</td>

                  {/* Action */}
                  <td>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/adminPanel/service/${service._id}`}
                        className="border border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white px-4 py-2 rounded-lg transition"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() => {
                          handleDelete(service._id);
                        }}
                        className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Page;
