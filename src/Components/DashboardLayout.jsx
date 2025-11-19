import React from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import Herosection from "../Components/Herosection";
import PopularProducts from "../Components/PopularProducts";

const DashboardLayout = () => {
  return (
    <div>
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Section */}
      <div className="flex flex-1">
        {/* Left Sidebar */}
        <div className="w-1/5 bg-gray-200 rounded-bl-xl">
          <Sidebar />
        </div>

        {/* Middle Content (Dashboard / Hero) */}
        <div className="flex-1">
          <Herosection />
           
        </div>

        {/* Right Side Panel */}
        <div className="w-85 bg-gray-200  rounded-br-xl border-gray-200">
         <PopularProducts />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
DashboardLayout.jsx


