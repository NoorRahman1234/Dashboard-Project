import React from "react";
import Home from "../assets/Home.jpeg";
import Products from "../assets/Products.jpeg";
import Customers from "../assets/Customers.jpeg";
import Shop from "../assets/Shop.jpeg";
import Income from "../assets/Income.jpeg";
import Promote from "../assets/Promote.jpeg";
import Help from "../assets/Help.jpeg";
import Logout from "../assets/Logout.jpeg";
import percent from "../assets/percent.jpeg";
import downaero from "../assets/downaero.jpeg"

const Sidebar = () => {
  return (
    <nav className="p-4 w-56  flex flex-col justify-between">
      <div>
        <ul className="space-y-3">
          <li className="flex items-center justify-between bg-[#F5F5F5] p-2 rounded-lg cursor-pointer">
            <div className="flex items-center space-x-5">
              <img src={Home} alt="" className="w-6" />
              <span className="text-lg font-medium">Home</span>
            </div>
          </li>
          <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
            <div className="flex items-center space-x-5">
              <img src={Products} alt="" className="w-6" />
              <span className="text-lg">Product</span>
            </div>
            <img src={downaero} alt="" className="w-8" />
          </li>
          <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
            <div className="flex items-center space-x-5">
              <img src={Customers} alt="" className="w-6" />
              <span className="text-lg">Customer</span>
            </div>
            <img src={downaero} alt="" className="w-8" />
          </li>
          <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
            <div className="flex items-center space-x-5">
              <img src={Shop} alt="" className="w-6" />
              <span className="text-lg">Shop</span>
            </div>
            <img src={downaero} alt="" className="w-8" />
          </li>
          <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
            <div className="flex items-center space-x-5">
              <img src={Income} alt="" className="w-6" />
              <span className="text-lg">Income</span>
            </div>
            <img src={downaero} alt="" className="w-8" />
          </li>
          <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
            <div className="flex items-center space-x-5">
              <img src={Promote} alt="" className="w-6" />
              <span className="text-lg">Promote</span>
            </div>
            <img src={downaero} alt="" className="w-8" />
          </li>
        </ul>
      </div>
      <hr className="my-4" />
      <div>
        <ul className="space-y-3"> 
           <li className="flex items-center p-2 rounded-lg cursor-pointer hover:bg-gray-100">
            <div className="flex items-center space-x-4">
              <img src={Help} alt="" className="w-6" />
              <span>Help</span>
            </div>
              {/* <img src={percent} alt="" className="w-8" /> */}
          </li>
          <li className="flex items-center p-2 rounded-lg cursor-pointer hover:bg-gray-100">
            <div className="flex items-center space-x-4">
              <img src={Logout} alt="" className="w-6" />
              <span>Logout</span>
            </div>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Sidebar;