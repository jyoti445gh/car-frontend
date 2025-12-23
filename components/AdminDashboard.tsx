"use client";

import { useState } from "react";
import SignupForm from "./signup-form-demo";
import AddCar from "./AddCar";
import AdminRegisterForm from "./AdminSignup";
import CarDetails from "@/app/cars/[id]/page";
import CarDetailsPage from "./AllCars";

export default function AdminDashboard() {
  const [currentPage, setCurrentPage] = useState("AddCar");

  // -------- COMPONENTS -------- //
  const AddCarPage = () => (
    <div>
        <AddCar/>
    </div>
  );

  const RemoveCarPage = () => (
    <AdminRegisterForm/>
  );

  const AddAdminPage = () => (
    <CarDetailsPage/>
  );

  // -------- RENDER PAGE -------- //
  const renderPage = () => {
    switch (currentPage) {
      case "AddCar":
        return <AddCarPage />;
      case "AddAdmin":
        return <RemoveCarPage />;
      case "RemoveCar":
        return <AddAdminPage />;
      default:
        return <p>Select an option</p>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      {/* MAIN CONTAINER */}
      <div className="flex">

        {/* SIDEBAR */}
        <aside className="w-64 h-screen bg-white shadow-xl border-r fixed left-0 top-0 flex flex-col p-6 space-y-4 mt-20">

          <button
            onClick={() => setCurrentPage("AddCar")}
            className={`w-full p-3 rounded-xl font-medium transition
              ${currentPage === "AddCar" ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}
            `}
          >
            Add a Car
          </button>

          <button
            onClick={() => setCurrentPage("RemoveCar")}
            className={`w-full p-3 rounded-xl font-medium transition
              ${currentPage === "RemoveCar" ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}
            `}
          >
            Remove or Update a Car
          </button>

          <button
            onClick={() => setCurrentPage("AddAdmin")}
            className={`w-full p-3 rounded-xl font-medium transition
              ${currentPage === "AddAdmin" ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}
            `}
          >
            Add Admin
          </button>

        </aside>

        {/* CONTENT AREA */}
        <main className="ml-64 w-full p-10">
          <div className="bg-white p-10 shadow-lg rounded-2xl min-h-[80vh]">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}
