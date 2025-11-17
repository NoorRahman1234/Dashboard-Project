import React from "react";
import downaero from "../assets/downaero.jpeg";
import Ellipse1 from "../assets/Ellipse 1.png";
import Ellipse2 from "../assets/Ellipse 2.png";
import Ellipse3 from "../assets/Ellipse 3.png";
import Ellipse4 from "../assets/Ellipse 4.png";
import Months from "../assets/Months.jpeg";
import cwincome from "../assets/cwincome.jpeg"
const Herosection = () => {
    const data = [
    320, 150, 340, 260, 60, 180, 100, 200, 170, 20, 310, 310,
  ];
  return (
    <section className="p-8 max-w-4xl mx-auto top-0 bg-gray-200">
      <div className="mb-8 mt-[-20px]">
        <h3 className="text-3xl font-bold text-left">Dashboard</h3>
      </div>

      <div className="mb-8 p-6 bg-white shadow-sm mt-[-20px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Overview</h2>
          <div className="relative">
            <button className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white">
              <span>All Time</span>
              <img src={downaero} alt="Dropdown Arrow" className="w-6 h-6" />
            </button>
          </div>
        </div> 
          
        <div className="flex space-x-6 ">
          <div className="bg-white p-6 rounded-lg shadow-md flex-1">
            <div className="flex justify-between items-center mb-1">
              <p className="text-gray-600">Customers</p>

              <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full">
                8%
              </span>
            </div>
            <p className="text-3xl font-bold">10,243</p>
           </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <p className="text-gray-600">Income</p>

              <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-1 rounded-full">
                8%
              </span>
                 <p className="text-3xl font-bold font-mono">$39,403,450</p>
          </div>
        </div>
        </div>
        
       <div className="mb-10">
        <p className="text-lg mb-4 font-normal text-left mt-4">
          Welcome to our  <b>new online experience</b>
        </p>

        <div className="flex space-x-8 gap-10">
          <div className="flex flex-col items-center">
            <img
              src={Ellipse1}
              alt="Johnson D."
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
            />
            <p className="text-sm mt-2 text-gray-700">Johnson D.</p>
          </div> 

          <div className="flex flex-col items-center">
            <img
              src={Ellipse2}
              alt="Didinya J."
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
            />
            <p className="text-sm mt-2 text-gray-700">Didinya J.</p>
          </div>

          <div className="flex flex-col items-center">
            <img
              src={Ellipse3}
              alt="Penny L."
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
            />
            <p className="text-sm mt-2 text-gray-700">Penny L.</p>
          </div>

          <div className="flex flex-col items-center">
            <img
              src={Ellipse4}
              alt="Elon M."
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
            />
            <p className="text-sm mt-2 text-gray-700">Elon M.</p>
          </div>
        </div>
      </div>
      </div>
 

      <div className="p-6 bg-white shadow-lg border border-gray-100 mt-[-10px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">Total Income</h2>
          <div className="relative">
            <button className="flex items-center space-x-2 px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white">
              <span>All Time</span>
              <img src={downaero} alt="Dropdown Arrow" className="w-3 h-3" />
            </button>
          </div>
        </div>
       
         <div className="w-full bg-white p-4 shadow flex items-end justify-between h-50 hover:border border-blue-500">
          
         {data.map((value, index) => (   
        <div
          key={index}
          className="bg-blue-500 w-6 "
          style={{ height: `${value / 4}px` }} // adjust height scale
        
        ></div>
        
      
      ))}
    </div>
    
    <div>
      <img src={Months} alt="" />
    </div>
      </div>
    </section>
  );
};

export default Herosection;