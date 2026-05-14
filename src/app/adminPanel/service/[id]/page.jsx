"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Wrench, IndianRupee, FileText, Image, Tag } from "lucide-react";
import { useParams } from "next/navigation";

const Page = () => {
  const [serviceData, setServiceData] = useState({
    serviceName: "",
    category: "",
    price: "",
    description: "",
    image: "",
    status: "Active",
  });

  const { id } = useParams();

  useEffect(() => {
    const fetchedServiceData = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/service/getServiceById/${id}`,
        );
        if (response.data.success) {
          setServiceData({
            serviceName: response.data.data.serviceName,
            category: response.data.data.category,
            price: response.data.data.price,
            description: response.data.data.description,
            image: response.data.data.status,
          });
        }
      } catch (error) {
        console.log("error while while getting the service by id ", error);
      }
    };
    fetchedServiceData();
  }, [id]);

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
      const response = await axios.put(
        `http://localhost:5000/api/service/updateService/${id}`,
        serviceData,
      );
      if (response.data.success) {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error while updateing the service", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Edit Service</h1>

        <p className="text-gray-500 mt-2">
          Update and manage your service details
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-3xl shadow-lg p-8 max-w-5xl">
        <form onSubmit={handleSubmit}>
          {/* Grid */}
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
                  value={serviceData.serviceName}
                  onChange={handleChange}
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
                  value={serviceData.category}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none"
                >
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
                  value={serviceData.price}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="text-gray-700 font-semibold mb-2 block">
                Status
              </label>

              <select
                name="status"
                value={serviceData.status}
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
                value={serviceData.description}
                onChange={handleChange}
                className="w-full bg-transparent outline-none resize-none"
              />
            </div>
          </div>

          {/* Image */}
          <div className="mt-6">
            <label className="text-gray-700 font-semibold mb-2 block">
              Service Image URL
            </label>

            <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3 bg-gray-50">
              <Image className="text-indigo-600 mr-3" size={20} />

              <input
                type="text"
                name="image"
                value={serviceData.image}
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
              Update Service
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
