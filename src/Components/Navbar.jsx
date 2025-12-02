// import React from "react";
// import vector from "../assets/vector.jpeg";
// import search from "../assets/search.jpeg";
// import createbtn from "../assets/createbtn.jpeg";
// import alarm from "../assets/alarm.jpeg";
// import pen from "../assets/pen.jpeg";
// import Profile from "../assets/Profile.jpeg";

// const Navbar = () => {
//   return (
//     <nav className="bg-white sticky top-0 z-50">
   
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      
//         <div className="flex items-center space-x-2">
//           <img src={vector} alt="vector logo" className="w-8 h-8" />
//           <h1 className="text-2xl font-bold text-gray-800">Duka</h1>
//         </div>

     
//         <div className="relative w-1/4 mr-90">
//           <img
//             src={search}
//             alt="search icon"
//             className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 opacity-50 ml-12"
//           />
//           <input
//             type="search"
//             placeholder="Search or type a command"
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ml-12"
//           />
//         </div>

//         {/* Right Section - Icons */}
//         <div className="flex items-center space-x-6 pr-3">
//           <img
//             src={createbtn}
//             alt="create"
//             className="w-12 h-6 cursor-pointer hover:scale-110 transition-transform"
//           />
//           <img
//             src={alarm}
//             alt="alarm"
//             className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform"
//           />
//           <img
//             src={pen}
//             alt="pen"
//             className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform"
//           />
//           <img
//             src={Profile}
//             alt="profile"
//             className="w-8 h-8 rounded-full cursor-pointer hover:scale-105 transition-transform"
//           />
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

 
// Responsive Design 
import React from "react";
import vector from "../assets/vector.jpeg";
import search from "../assets/search.jpeg";
import createbtn from "../assets/createbtn.jpeg";
import alarm from "../assets/alarm.jpeg";
import pen from "../assets/pen.jpeg";
import Profile from "../assets/Profile.jpeg";

const Navbar = () => {
  return (
    <nav className="bg-white sticky top-0 z-50 w-full shadow-sm rounded-tl-xl rounded-tr-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between ">

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src={vector} alt="vector" className="w-8 h-8" />
          <h1 className="text-2xl font-bold text-gray-800">Duka</h1>
        </div>

        {/* Search Bar */}
        <div className="hidden md:block w-1/2 lg:w-1/3 relative ">
          <img
            src={search}
            alt="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50"
          />
          <input
            type="text"
            placeholder="Search or type a command"
            className="w-full pl-10  py-2 rounded-lg 
                      hover: border-blue-500  bg-gray-200"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <img
            src={createbtn}
            alt="create"
            className="w-12 h-6 cursor-pointer hover:scale-110 transition-transform hidden sm:block"
          />

          <img
            src={alarm}
            alt="alarm"
            className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform"
          />

          <img
            src={pen}
            alt="pen"
            className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform"
          />

          <img
            src={Profile}
            alt="profile"
            className="w-8 h-8 rounded-full cursor-pointer hover:scale-105 transition-transform"
          />
        </div>
      </div>

      {/* Mobile Search Bar (Visible only on small screens) */}
      <div className="md:hidden px-4 pb-3 mt-2">
        <div className="relative">
          <img
            src={search}
            alt="search"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 opacity-50"
          />
          <input
            type="text"
            placeholder="Search or type a command"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg 
                       focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;