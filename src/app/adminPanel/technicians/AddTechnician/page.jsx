"use client";
import React, { useState } from "react";
import axios from "axios";
import { User, Phone, Wrench, Mail, MapPin } from "lucide-react";

const page = () => {
  const [technicianData, setTechnicianData] = useState({
    fullName: "",
    email: "",
    number: "",
    address: "",
    designation: "",
    experience: 0,
    status: true,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTechnicianData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/technician/create",
        technicianData,
      );
      if (response.data.success) {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error while adding tchnicain", error);
    }
  };

  return (
    <div className="w-full flex-1 bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Add Technician</h1>

        <p className="text-gray-500 mt-1">
          Fill the details to add a new technician
        </p>
      </div>

      {/* Form Card */}
      <div className="w-full bg-white rounded-3xl shadow-md p-8 max-w-4xl">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <div className="flex items-center bg-gray-100 rounded-2xl px-4 py-3">
              <User size={18} className="text-gray-500" />

              <input
                name="fullName"
                onChange={handleChange}
                type="text"
                placeholder="Enter technician name"
                className="bg-transparent outline-none ml-3 w-full"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>

            <div className="flex items-center bg-gray-100 rounded-2xl px-4 py-3">
              <Phone size={18} className="text-gray-500" />

              <input
                name="number"
                onChange={handleChange}
                type="text"
                placeholder="Enter phone number"
                className="bg-transparent outline-none ml-3 w-full"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <div className="flex items-center bg-gray-100 rounded-2xl px-4 py-3">
              <Mail size={18} className="text-gray-500" />

              <input
                name="email"
                onChange={handleChange}
                type="email"
                placeholder="Enter email"
                className="bg-transparent outline-none ml-3 w-full"
              />
            </div>
          </div>

          {/* Service */}
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Service Type
            </label>

            <div className="flex items-center bg-gray-100 rounded-2xl px-4 py-3">
              <Wrench size={18} className="text-gray-500" />

              <select className="bg-transparent outline-none ml-3 w-full">
                <option>Select service</option>
                <option>AC Repair</option>
                <option>Refrigerator Repair</option>
                <option>Washing Machine Repair</option>
                <option>Electrician</option>
                <option>Plumber</option>
              </select>
            </div>
          </div> */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Designation
            </label>

            <div className="flex items-center bg-gray-100 rounded-2xl px-4 py-3">
              {/* <Mail size={18} className="text-gray-500" /> */}

              <input
                name="designation"
                onChange={handleChange}
                type="text"
                placeholder="Enter desigination"
                className="bg-transparent outline-none ml-3 w-full"
              />
            </div>
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>

            <div className="flex items-start bg-gray-100 rounded-2xl px-4 py-3">
              <MapPin size={18} className="text-gray-500 mt-1" />

              <textarea
                rows={4}
                name="address"
                onChange={handleChange}
                placeholder="Enter address"
                className="bg-transparent outline-none ml-3 w-full resize-none"
              ></textarea>
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>

            <select
              name="status"
              onChange={handleChange}
              className="w-full bg-gray-100 rounded-2xl px-4 py-3 outline-none"
            >
              <option value={true}>Active</option>
              <option value={false}>Inactive</option>
            </select>
          </div>

          {/* Experience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Experience
            </label>

            <input
              name="experience"
              onChange={handleChange}
              type="text"
              placeholder="e.g. 3 Years"
              className="w-full bg-gray-100 rounded-2xl px-4 py-3 outline-none"
            />
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex items-center gap-4 mt-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-medium transition-all shadow-md"
            >
              Add Technician
            </button>

            <button
              type="button"
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-8 py-3 rounded-2xl font-medium transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default page;
