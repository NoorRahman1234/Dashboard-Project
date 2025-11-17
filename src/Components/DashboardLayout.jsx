import React from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import Herosection from "../Components/Herosection";
import PopularProducts from "../Components/PopularProducts";

const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Section */}
      <div className="flex flex-1">
        {/* Left Sidebar */}
        <div className="w-1/5 bg-white shadow-md">
          <Sidebar />
        </div>

        {/* Middle Content (Dashboard / Hero) */}
        <div className="flex-1">
          <Herosection />
        </div>

        {/* Right Side Panel */}
        <div className="w-85 bg-white shadow-md  border-gray-200">
          <PopularProducts />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
DashboardLayout.jsx