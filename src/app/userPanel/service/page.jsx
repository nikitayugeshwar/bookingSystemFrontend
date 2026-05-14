"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { IndianRupee, Wrench, ArrowRight, Star } from "lucide-react";

const Page = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/service/getAllService",
        );

        if (response.data.success) {
          setServices(response.data.data);
        }
      } catch (error) {
        console.log("Error fetching services", error);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="min-h-screen w-full  bg-gray-100">
      {/* Hero Section */}
      <div className="bg-indigo-600 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-4">
            Home Services at Your Doorstep
          </h1>

          <p className="text-lg text-indigo-100 max-w-2xl">
            Book trusted professionals for repair, installation, cleaning, and
            more services with just one click.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Available Services
            </h2>

            <p className="text-gray-500 mt-2">
              Choose the best service for your needs
            </p>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300 group"
            >
              {/* Service Image */}
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.serviceName}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />

                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-indigo-600 shadow">
                  {service.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title */}
                <div className="flex items-center gap-2 mb-3">
                  <Wrench className="text-indigo-600" size={20} />

                  <h3 className="text-2xl font-bold text-gray-800">
                    {service.serviceName}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-500 text-sm leading-6 mb-5">
                  {service.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-5">
                  <Star className="text-yellow-500 fill-yellow-500" size={18} />
                  <Star className="text-yellow-500 fill-yellow-500" size={18} />
                  <Star className="text-yellow-500 fill-yellow-500" size={18} />
                  <Star className="text-yellow-500 fill-yellow-500" size={18} />
                  <Star className="text-yellow-500 fill-yellow-500" size={18} />

                  <span className="text-sm text-gray-500 ml-2">
                    5.0 Ratings
                  </span>
                </div>

                {/* Price + Button */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-indigo-600 font-bold text-2xl">
                    <IndianRupee size={22} />
                    {service.price}
                  </div>

                  <Link
                    href={`/userPanel/service/${service._id}`}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 transition"
                  >
                    Book Now
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {services.length === 0 && (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-gray-700">
              No Services Available
            </h2>

            <p className="text-gray-500 mt-3">
              Services will appear here once added by admin.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
