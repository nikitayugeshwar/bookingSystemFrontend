"use client";

import React, { useState } from "react";
import Image from "next/image";
import axios from "axios";
import {
  CalendarDays,
  Clock3,
  IndianRupee,
  MapPin,
  Phone,
  Star,
  User,
  Wrench,
} from "lucide-react";
import { useParams } from "next/navigation";

const Page = () => {
  const [bookingData, setBookingData] = useState({
    phone: "",
    address: "",
    date: "",
    time: "",
  });
  //   const [selectedDate, setSelectedDate] = useState("");
  //   const [selectedTime, setSelectedTime] = useState("");

  const { serviceId } = useParams();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/booking/createBooking",
        bookingData,
        { withCredentials: true },
      );
      if (response.data.success) {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error while booking", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Section */}
        <div className="lg:col-span-2">
          {/* Service Image */}
          {/* <div className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop"
              alt="Service"
              fill
              className="object-cover"
            />
          </div> */}

          {/* Service Details */}
          <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">
            <div className="flex items-center gap-3 mb-4">
              <Wrench className="text-indigo-600" size={28} />

              <h1 className="text-4xl font-bold text-gray-800">
                AC Repair Service
              </h1>
            </div>

            {/* Category + Rating */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-semibold">
                Repair
              </span>

              <div className="flex items-center gap-1">
                <Star className="fill-yellow-400 text-yellow-400" size={18} />
                <Star className="fill-yellow-400 text-yellow-400" size={18} />
                <Star className="fill-yellow-400 text-yellow-400" size={18} />
                <Star className="fill-yellow-400 text-yellow-400" size={18} />
                <Star className="fill-yellow-400 text-yellow-400" size={18} />

                <span className="text-gray-500 ml-2">5.0 (250 Reviews)</span>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                Service Description
              </h2>

              <p className="text-gray-600 leading-8">
                Professional AC repair and maintenance service for your home and
                office. Our expert technicians provide fast, reliable, and
                affordable repair solutions with complete customer satisfaction.
                We handle cooling issues, gas filling, installation, cleaning,
                and more.
              </p>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                What's Included
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-100 p-4 rounded-2xl">
                  ✅ AC Inspection
                </div>

                <div className="bg-gray-100 p-4 rounded-2xl">
                  ✅ Cooling Check
                </div>

                <div className="bg-gray-100 p-4 rounded-2xl">✅ Gas Refill</div>

                <div className="bg-gray-100 p-4 rounded-2xl">
                  ✅ Full Cleaning
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <div>
          <div className="bg-white rounded-3xl shadow-lg p-8 sticky top-6">
            {/* Price */}
            <div className="flex items-center gap-2 text-indigo-600 mb-6">
              <IndianRupee size={30} />

              <span className="text-4xl font-bold">999</span>
            </div>

            {/* Technician */}
            <div className="flex items-center gap-4 bg-gray-100 rounded-2xl p-4 mb-6">
              <div className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                <User size={24} />
              </div>

              <div>
                <h3 className="font-bold text-lg text-gray-800">Rahul Kumar</h3>

                <p className="text-gray-500 text-sm">Expert Technician</p>
              </div>
            </div>

            {/* Booking Form */}
            <div className="space-y-5">
              {/* Name */}
              {/* <div>
                <label className="font-semibold text-gray-700 mb-2 block">
                  Full Name
                </label>

                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3">
                  <User className="text-indigo-600 mr-3" size={20} />

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full outline-none"
                  />
                </div>
              </div> */}

              {/* Phone */}
              <div>
                <label className="font-semibold text-gray-700 mb-2 block">
                  Phone Number
                </label>

                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3">
                  <Phone className="text-indigo-600 mr-3" size={20} />

                  <input
                    type="text"
                    name="phone"
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full outline-none"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="font-semibold text-gray-700 mb-2 block">
                  Address
                </label>

                <div className="flex items-start border border-gray-300 rounded-xl px-4 py-3">
                  <MapPin className="text-indigo-600 mr-3 mt-1" size={20} />

                  <textarea
                    name="address"
                    onChange={handleChange}
                    rows="3"
                    placeholder="Enter full address"
                    className="w-full outline-none resize-none"
                  />
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="font-semibold text-gray-700 mb-2 block">
                  Select Date
                </label>

                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3">
                  <CalendarDays className="text-indigo-600 mr-3" size={20} />

                  <input
                    type="date"
                    name="date"
                    // value={selectedDate}
                    onChange={handleChange}
                    className="w-full outline-none"
                  />
                </div>
              </div>

              {/* Time */}
              <div>
                <label className="font-semibold text-gray-700 mb-2 block">
                  Select Time
                </label>

                <div className="flex items-center border border-gray-300 rounded-xl px-4 py-3">
                  <Clock3 className="text-indigo-600 mr-3" size={20} />

                  <select
                    name="time"
                    onChange={handleChange}
                    className="w-full outline-none bg-transparent"
                  >
                    <option value="">Choose Time</option>
                    <option>09:00 AM</option>
                    <option>11:00 AM</option>
                    <option>01:00 PM</option>
                    <option>03:00 PM</option>
                    <option>05:00 PM</option>
                  </select>
                </div>
              </div>

              {/* Button */}
              <button
                onClick={handleBooking}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl text-lg font-semibold transition"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
