"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Wrench,
  IndianRupee,
  FileText,
  Image,
  Tag,
  UserCog,
} from "lucide-react";

const Page = () => {
  const [technicians, setTechnicians] = useState([]);

  const [serviceData, setServiceData] = useState({
    serviceName: "",
    category: "",
    price: "",
    description: "",
    image: "",
    technician: "", // NEW FIELD
    status: "Active",
  });

  // FETCH TECHNICIANS
  useEffect(() => {
    const fetchTechnicians = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/technician/getAllTechnician",
        );

        if (response.data.success) {
          setTechnicians(response.data.data);
        }
      } catch (error) {
        console.log("Error fetching technicians", error);
      }
    };

    fetchTechnicians();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setServiceData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/service/createService",
        serviceData,
      );

      if (response.data.success) {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error while adding services", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Add New Service</h1>

        <p className="text-gray-500 mt-2">
          Create and manage services for your platform
        </p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-3xl shadow-lg p-8 max-w-4xl">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Service Name */}
            <div>
              <label className="text-gray-700 font-semibold mb-2 block">
                Service Name
              </label>

              <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
                <Wrench className="text-indigo-600 mr-3" size={20} />

                <input
                  type="text"
                  name="serviceName"
                  onChange={handleChange}
                  placeholder="Enter service name"
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label className="text-gray-700 font-semibold mb-2 block">
                Category
              </label>

              <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
                <Tag className="text-indigo-600 mr-3" size={20} />

                <select
                  name="category"
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none"
                >
                  <option value="">Select category</option>
                  <option value="Repair">Repair</option>
                  <option value="Installation">Installation</option>
                  <option value="Cleaning">Cleaning</option>
                  <option value="Home Service">Home Service</option>
                </select>
              </div>
            </div>

            {/* Price */}
            <div>
              <label className="text-gray-700 font-semibold mb-2 block">
                Price
              </label>

              <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
                <IndianRupee className="text-indigo-600 mr-3" size={20} />

                <input
                  type="number"
                  name="price"
                  onChange={handleChange}
                  placeholder="Enter price"
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>

            {/* Technician Select */}
            <div>
              <label className="text-gray-700 font-semibold mb-2 block">
                Select Technician
              </label>

              <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
                <UserCog className="text-indigo-600 mr-3" size={20} />

                <select
                  name="technician"
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none"
                >
                  <option value="">Select Technician</option>

                  {technicians.map((tech) => (
                    <option key={tech._id} value={tech._id}>
                      {tech.fullName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="text-gray-700 font-semibold mb-2 block">
                Status
              </label>

              <select
                name="status"
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 outline-none"
              >
                <option value="Active">Active</option>
                <option value="Pending">Pending</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6">
            <label className="text-gray-700 font-semibold mb-2 block">
              Description
            </label>

            <div className="flex border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
              <FileText className="text-indigo-600 mr-3 mt-1" size={20} />

              <textarea
                rows="5"
                name="description"
                onChange={handleChange}
                placeholder="Enter service description..."
                className="w-full bg-transparent outline-none resize-none"
              />
            </div>
          </div>

          {/* Image URL */}
          <div className="mt-6">
            <label className="text-gray-700 font-semibold mb-2 block">
              Service Image URL
            </label>

            <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
              <Image className="text-indigo-600 mr-3" size={20} />

              <input
                type="text"
                name="image"
                onChange={handleChange}
                placeholder="Paste image URL"
                className="w-full bg-transparent outline-none"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-4 mt-8">
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition shadow-lg"
            >
              Add Service
            </button>

            <button
              type="button"
              className="border border-gray-300 hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Page;
