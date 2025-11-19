// import React from "react";
// import Home from "../assets/Home.jpeg";
// import Products from "../assets/Products.jpeg";
// import Customers from "../assets/Customers.jpeg";
// import Shop from "../assets/Shop.jpeg";
// import Income from "../assets/Income.jpeg";
// import Promote from "../assets/Promote.jpeg";
// import Help from "../assets/Help.jpeg";
// import Logout from "../assets/Logout.jpeg";
// import percent from "../assets/percent.jpeg";
// import downaero from "../assets/downaero.jpeg"

// const Sidebar = () => {
//   return (
//     <nav className="p-4 w-56  flex flex-col justify-between">
//       <div>
//         <ul className="space-y-3">
//           <li className="flex items-center justify-between bg-[#F5F5F5] p-2 rounded-lg cursor-pointer">
//             <div className="flex items-center space-x-5">
//               <img src={Home} alt="" className="w-6" />
//               <span className="text-lg font-medium">Home</span>
//             </div>
//           </li>
//           <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
//             <div className="flex items-center space-x-5">
//               <img src={Products} alt="" className="w-6" />
//               <span className="text-lg">Product</span>
//             </div>
//             <img src={downaero} alt="" className="w-8" />
//           </li>
//           <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
//             <div className="flex items-center space-x-5">
//               <img src={Customers} alt="" className="w-6" />
//               <span className="text-lg">Customer</span>
//             </div>
//             <img src={downaero} alt="" className="w-8" />
//           </li>
//           <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
//             <div className="flex items-center space-x-5">
//               <img src={Shop} alt="" className="w-6" />
//               <span className="text-lg">Shop</span>
//             </div>
//             <img src={downaero} alt="" className="w-8" />
//           </li>
//           <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
//             <div className="flex items-center space-x-5">
//               <img src={Income} alt="" className="w-6" />
//               <span className="text-lg">Income</span>
//             </div>
//             <img src={downaero} alt="" className="w-8" />
//           </li>
//           <li className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100">
//             <div className="flex items-center space-x-5">
//               <img src={Promote} alt="" className="w-6" />
//               <span className="text-lg">Promote</span>
//             </div>
//             <img src={downaero} alt="" className="w-8" />
//           </li>
//         </ul>
//       </div>
//       <hr className="my-4" />
//       <div>
//         <ul className="space-y-3"> 
//            <li className="flex items-center p-2 rounded-lg cursor-pointer hover:bg-gray-100">
//             <div className="flex items-center space-x-4">
//               <img src={Help} alt="" className="w-6" />
//               <span>Help</span>
//             </div>
//               {/* <img src={percent} alt="" className="w-8" /> */}
//           </li>
//           <li className="flex items-center p-2 rounded-lg cursor-pointer hover:bg-gray-100">
//             <div className="flex items-center space-x-4">
//               <img src={Logout} alt="" className="w-6" />
//               <span>Logout</span>
//             </div>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Sidebar;


// Responsive design
import React, { useState } from "react";
import Home from "../assets/Home.jpeg";
import Products from "../assets/Products.jpeg";
import Customers from "../assets/Customers.jpeg";
import Shop from "../assets/Shop.jpeg";
import Income from "../assets/Income.jpeg";
import Promote from "../assets/Promote.jpeg";
import Help from "../assets/Help.jpeg";
import Logout from "../assets/Logout.jpeg";
import percent from "../assets/percent.jpeg";
import downaero from "../assets/downaero.jpeg";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className="md:hidden p-3 fixed top-4 left-4 z-50 bg-gray-200"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* Sidebar */}
      <nav
        className={`fixed md:static top-0 left-0 h-full bg-white shadow-lg p-4 
        flex flex-col justify-between transform transition-transform duration-300 z-40 rounded-bl-xl
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:w-56 w-64`}
      >
        <div>
          <ul className="space-y-3 mt-10 md:mt-0">
            <li className="flex items-center justify-between bg-[#F5F5F5] p-2 rounded-lg cursor-pointer">
              <div className="flex items-center space-x-5">
                <img src={Home} alt="" className="w-6" />
                <span className="text-lg font-medium">Home</span>
              </div>
            </li>

            {/* Menu Items */}
            {[
              { icon: Products, text: "Product" },
              { icon: Customers, text: "Customer" },
              { icon: Shop, text: "Shop" },
              { icon: Income, text: "Income" },
              { icon: Promote, text: "Promote" },
            ].map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-gray-100"
              >
                <div className="flex items-center space-x-5">
                  <img src={item.icon} alt="" className="w-6" />
                  <span className="text-lg">{item.text}</span>
                </div>
                <img src={downaero} alt="" className="w-8" />
              </li>
            ))}
          </ul>
        </div>

        <hr className="my-4" />

        {/* Bottom Section */}
        <div>
          <ul className="space-y-3">
            <li className="flex items-center p-2 rounded-lg cursor-pointer hover:bg-gray-100">
              <div className="flex items-center space-x-4">
                <img src={Help} alt="" className="w-6" />
                <span>Help</span>
              </div>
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
    </>
  );
};

export default Sidebar;