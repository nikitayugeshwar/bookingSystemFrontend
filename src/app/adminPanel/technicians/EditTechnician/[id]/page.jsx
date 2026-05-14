"use client";
import React, { useEffect, useState } from "react";
import { User, Phone, Mail, Wrench, MapPin, Save } from "lucide-react";
import axios from "axios";
import { useParams } from "next/navigation";

const page = () => {
  const [technicianData, setTechnicianData] = useState({
    fullName: "",
    email: "",
    number: "",
    address: "",
    designation: "",
    experience: 0,
    status: false,
  });

  const { id } = useParams();

  useEffect(() => {
    const getTechnician = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/technician/findTechinicainById/${id}`,
        );
        if (response.data.success) {
          setTechnicianData({
            fullName: response.data.data.fullName,
            email: response.data.data.email,
            number: response.data.data.number,
            address: response.data.data.address,
            designation: response.data.data.designation,
            experience: response.data.data.experience,
            status: response.data.data.status,
          });
        }
      } catch (error) {
        console.log("error while getting the techncian by id", error);
      }
    };
    getTechnician();
  }, [id]);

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
      const response = await axios.put(
        `http://localhost:5000/api/technician/updateTechinicain/${id}`,
        technicianData,
      );
      if (response.data.success) {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error while updateing the etchinicain", error);
    }
  };

  return (
    <div className="flex-1 bg-gray-100 min-h-screen p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Edit Technician</h1>

        <p className="text-gray-500 mt-1">Update technician details here</p>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-3xl shadow-md p-8 max-w-5xl">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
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
                value={technicianData.fullName}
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
                value={technicianData.number}
                onCanPlay={handleChange}
                type="text"
                placeholder="enter number here"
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
                value={technicianData.email}
                type="email"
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
              Desigation
            </label>
            <div className="flex items-center bg-gray-100 rounded-2xl px-4 py-3">
              <Mail size={18} className="text-gray-500" />

              <input
                name="desigination"
                onChange={handleChange}
                value={technicianData.designation}
                type="text"
                className="bg-transparent outline-none ml-3 w-full"
              />
            </div>
          </div>

          {/* Experience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Experience
            </label>

            <input
              name="experience"
              onChange={handleChange}
              value={technicianData.experience}
              type="text"
              className="w-full bg-gray-100 rounded-2xl px-4 py-3 outline-none"
            />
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

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>

            <div className="flex items-start bg-gray-100 rounded-2xl px-4 py-3">
              <MapPin size={18} className="text-gray-500 mt-1" />

              <textarea
                name="address"
                onChange={handleChange}
                value={technicianData.address}
                rows={4}
                className="bg-transparent outline-none ml-3 w-full resize-none"
              ></textarea>
            </div>
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex items-center gap-4 mt-4">
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-medium transition-all shadow-md"
            >
              <Save size={18} />
              Update Technician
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
