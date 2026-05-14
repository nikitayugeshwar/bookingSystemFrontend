"use client";
import Link from "next/link";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";


const page = () => {
  const [techinicianData, setTechnicianData] = useState([]);
  const [isDelete, setIsDelete] = useState(0);
  const [page, setPage] = useState(1);

  const limit = 2;

  useEffect(() => {
    const fetchedTechnician = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/technician/getAllTechnician",
        );
        if (response.data.success) {
          setTechnicianData(response.data.data);
        }
      } catch (error) {
        console.log("technician fetched successfully", error);
      }
    };

    fetchedTechnician();
  }, [isDelete]);

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/technician/deleteTechinician/${id}`,
      );
      if (response.data.success) {
        alert(response.data.message);
        setIsDelete((prev) => prev + 1);
      }
    } catch (error) {
      console.log("error while deleting the technician", error);
    }
  };

  

  const totalPage = Math.ceil(techinicianData.length / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const currentTechnicians = techinicianData.slice(startIndex, endIndex);

  return (
    <div className="flex-1 bg-gray-100 p-6 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Technicians</h1>

          <p className="text-gray-500 mt-1">Manage all technicians here</p>
        </div>

        <Link
          href={"/adminPanel/technicians/AddTechnician"}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-medium transition-all shadow-md"
        >
          <Plus size={20} />
          Add Technician
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 flex items-center gap-3">
        <Search size={18} className="text-gray-500" />

        <input
          type="text"
          placeholder="Search technician..."
          className="w-full outline-none text-sm"
        />
      </div>

      {/* pagination */}
      <div className="flex flex-row gap-5">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="h-12 w-12 border border-grey-500 rounded-2xl cursor-pointer"
        >
          prev
        </button>
        <button className="h-12 min-w-12 px-4 bg-blue-600 text-white rounded-2xl">
          {page}
        </button>
        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPage}
          className="h-12 w-12 border border-grey-500 rounded-2xl cursor-pointer"
        >
          next
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-5 text-sm font-semibold text-gray-700">
                  Name
                </th>

                <th className="p-5 text-sm font-semibold text-gray-700">
                  Designation
                </th>

                <th className="p-5 text-sm font-semibold text-gray-700">
                  Phone
                </th>

                <th className="p-5 text-sm font-semibold text-gray-700">
                  Status
                </th>

                <th className="p-5 text-sm font-semibold text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {currentTechnicians.map((tech) => (
                <tr
                  key={tech.id}
                  className="border-b hover:bg-gray-50 transition-all"
                >
                  <td className="p-5 font-medium text-gray-800">
                    {tech.fullName}
                  </td>

                  <td className="p-5 text-gray-600">{tech.designation}</td>

                  <td className="p-5 text-gray-600">{tech.number}</td>

                  <td className="p-5">
                    <span
                      className={`px-4 py-1 rounded-full text-sm font-medium ${
                        tech.status === true
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {tech.status ? "active" : "inactive"}
                    </span>
                  </td>

                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/adminPanel/technicians/EditTechnician/${tech._id}`}
                        className="p-2 rounded-xl bg-blue-100 hover:bg-blue-200 transition-all"
                      >
                        <Pencil size={18} className="text-blue-700" />
                      </Link>

                      <button
                        onClick={() => {
                          handleDelete(tech._id);
                        }}
                        className="p-2 rounded-xl bg-red-100 hover:bg-red-200 transition-all"
                      >
                        <Trash2 size={18} className="text-red-700" />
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

export default page;
