
// Responsive design
import React from "react";
import downaero from "../assets/downaero.jpeg";
import Ellipse1 from "../assets/Ellipse 1.png";
import Ellipse2 from "../assets/Ellipse 2.png";
import Ellipse3 from "../assets/Ellipse 3.png";
import Ellipse4 from "../assets/Ellipse 4.png";
import Months from "../assets/Months.jpeg";

const Herosection = () => {
  const data = [320, 150, 340, 260, 60, 180, 100, 200, 170, 20, 310, 310];

  return (
    <section className="p-4 sm:p-8 max-w-5xl mx-auto bg-gray-200">
      
      {/* Dashboard Heading */}
      <div className="mb-4">
        <h3 className="text-3xl font-bold text-left">Dashboard</h3>
      </div>

      {/* Overview Box */}
      <div className="bg-white p-6 shadow-sm  mb-8">
        
        {/* Overview Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Overview</h2>

          <button className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white">
            <span>All Time</span>
            <img src={downaero} alt="" className="w-4 h-4" />
          </button>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Customers Box */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-1">
              <p className="text-gray-600">Customers</p>
              <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full">
                8%
              </span>
            </div>
            <p className="text-2xl font-bold">10,243</p>
          </div>

          {/* Income Box */}
          <div className="bg-white p-6 rounded-lg shadow-md ">
            <div className="flex justify-between items-center mb-1">
              <p className="text-gray-600">Income</p>
              <span className="text-xs font-medium text-green-700 bg-white-500 px-2 py-1 rounded-full">
                8%
              </span>
            </div>
            <p className="text-2xl font-bold font-mono">$39,403,450</p>
          </div>

        </div>

        {/* Welcome Section */}
        <div className="mt-8">
          <p className="text-lg mb-4 text-left">
            Welcome to our <b>new online experience</b>
          </p>

          {/* Responsive Avatar Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[Ellipse1, Ellipse2, Ellipse3, Ellipse4].map((img, i) => (
              <div key={i} className="flex flex-col items-center">
                <img
                  src={img}
                  alt="User"
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                />
                <p className="text-sm mt-2 text-gray-700">
                  {["Johnson D.", "Didinya J.", "Penny L.", "Elon M."][i]}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Total Income Section */}
      <div className="bg-white p-6 shadow-lg  border border-gray-100">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Total Income</h2>

          <button className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white">
            <span>All Time</span>
            <img src={downaero} alt="" className="w-3 h-3" />
          </button>
        </div>

        {/* Responsive Bar Chart */}
        <div className="w-full p-4 shadow-inner bg-white flex items-end justify-between h-44 sm:h-52">
          {data.map((value, index) => (
            <div
              key={index}
              className="bg-blue-500 w-3 sm:w-5 rounded"
              style={{ height: `${value / 4}px` }}
            ></div>
          ))}
        </div>

        {/* Bottom Months Image */}
        <div className="mt-4">
          <img src={Months} alt="Months chart" className="w-full" />
        </div>

      </div>
    </section>
  );
};

export default Herosection;




