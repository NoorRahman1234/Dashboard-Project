// import React from "react";
// import ProductA from "../assets/ProductA.jpeg"
// import ProductB from "../assets/ProductB.jpeg";
// import ProductC from "../assets/ProductC.jpeg";
// import ProductD from "../assets/ProductD.jpeg";

// const PopularProducts = () => {
//   return (
//     <div className="w-80 h-full p-6 bg-white rounded-lg shadow-lg border border-gray-100 mb-8">
//       {/* <div className="bg-gray-300 p-10 rounded-lg"> */}
//         <div className="mb-6">
//           <span className="text-xl font-semibold text-gray-800">
//             Popular Products
//           </span>
//         </div>
        
//         <div className="flex justify-between text-sm font-medium text-gray-500 border-b border-gray-200 pb-2 mb-3">
//           <h1 className="w-2/3">PRODUCT</h1>
//           <h1 className="w-1/3 text-right">EARNINGS</h1>
//         </div>
//         <div className="space-y-4">
//           <div className="flex justify-between items-center py-2">
//             <div className="flex items-center space-x-3 w-2/3">
//               <img
//                 src={ProductA}
//                 alt="Product A"
//                 className="w-8 h-8 rounded object-cover"/>
//               <div>
//                 <p className="text-sm font-semibold text-gray-800">Product A</p>
//                 <p className="text-xs text-gray-500">UI Kit</p>
//               </div>
//             </div>
//             <h1 className="text-sm font-bold text-gray-700 w-1/3 text-right">
//               $5,461
//             </h1>
//           </div>
//           <hr className="border-gray-100" />
//           <div className="flex justify-between items-center py-2">
//             <div className="flex items-center space-x-3 w-2/3">
//               <img
//                 src={ProductB}
//                 alt="Product B"
//                 className="w-8 h-8 rounded object-cover"/>
//               <div>
//                 <p className="text-sm font-semibold text-gray-800">Product B</p>
//                 <p className="text-xs text-gray-500">UI Kit</p>
//               </div>
//             </div>
//             <h1 className="text-sm font-bold text-gray-700 w-1/3 text-right">
//               $5,461
//             </h1>
//           </div>
//           <hr className="border-gray-100" />
//           <div className="flex justify-between items-center py-2">
//             <div className="flex items-center space-x-3 w-2/3">
//               <img
//                 src={ProductC}
//                 alt="Product C"
//                 className="w-8 h-8 rounded object-cover"/>
//               <div>
//                 <p className="text-sm font-semibold text-gray-800">Product C</p>
//                 <p className="text-xs text-gray-500">UI Kit</p>
//               </div>
//             </div>
//             <h1 className="text-sm font-bold text-gray-700 w-1/3 text-right">
//               $5,461
//             </h1>
//           </div>
//           <hr className="border-gray-100" />
//           <div className="flex justify-between items-center py-2">
//             <div className="flex items-center space-x-3 w-2/3">
//               <img
//                 src={ProductD}
//                 alt="Product D"
//                 className="w-8 h-8 rounded object-cover"
//               />
//               <div>
//                 <p className="text-sm font-semibold text-gray-800">Product D</p>
//                 <p className="text-xs text-gray-500">UI Kit</p>
//               </div>
//             </div>
//             <h1 className="text-sm font-bold text-gray-700 w-1/3 text-right">
//               $5,461
//             </h1>
//           </div>
//           <div className="mt-6 text-center">
//             <button className="px-15 py-2 bg-blue-600 text-white text-lg font-medium rounded-sm hover:bg-blue-900 transition-colors">
//               All Products
//             </button>
//           </div>
//         </div>
//         <div className="bg-white mt-5 ">
//           <h1 className="font-bold text-2xl font-sans py-4 text-left ml-2">Comments</h1>
//           <div className="flex gap-10 pl-1">
//             <h1 className="text-lg font-serif ml-2 ">Comments</h1>
//             <h1 className="text-lg mr-12 font-serif">Date</h1>
//           </div>
//           <div className="h-1 bg-gray-300 my-4"></div>
//           <p className="w-50 text-gray-700 pr-10 text-justify ml-2 mr-2  ">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
//             eiusmod tempor incididunt ut Ut enim ad minim veniam, quis nostrud
//             exercitation
//           </p>
//         </div>
     
//       </div>
         
//     // </div>
    
//   );
// };

// export default PopularProducts;



// Responsive design
import React from "react";
import ProductA from "../assets/ProductA.jpeg";
import ProductB from "../assets/ProductB.jpeg";
import ProductC from "../assets/ProductC.jpeg";
import ProductD from "../assets/ProductD.jpeg";

const PopularProducts = () => {
  return (
    <div className=" sm:w-75 md:w-78  p-4 bg-white shadow-lg  mt-21">
      
      {/* Header */}
      <div className="mb-6 text-left">
        <span className="text-xl font-semibold text-gray-800">
          Popular Products
        </span>
      </div>

      {/* Table Header */}
      <div className="flex justify-between text-sm font-medium text-gray-500 border-b border-gray-200 pb-2 mb-3 text-left">
        <h1 className="w-2/3">PRODUCT</h1>
        <h1 className="w-1/3 text-right">EARNINGS</h1>
      </div>

      {/* Product List */}
      <div className="space-y-4">
        {[ProductA, ProductB, ProductC, ProductD].map((img, i) => (
          <div key={i}>
            <div className="flex justify-between items-center py-2">
              <div className="flex items-center space-x-3 w-2/3">
                <img
                  src={img}
                  alt="Product"
                  className="w-8 h-8 rounded object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Product {String.fromCharCode(65 + i)}
                  </p>
                  <p className="text-xs text-gray-500">UI Kit</p>
                </div>
              </div>
              <h1 className="text-sm font-bold text-gray-700 w-1/3 text-right">
                $5,461
              </h1>
            </div>
            {i !== 3 && <hr className="border-gray-100" />}
          </div>
        ))}

        {/* Button */}
        <div className="mt-6 text-center">
          <button className="px-6 py-2 bg-blue-600 text-white text-lg font-medium rounded-md hover:bg-blue-900 transition-colors w-full sm:w-auto">
            All Products
          </button>
        </div>
      </div>

      {/* Comments Section */}
      <div className="mt-10 bg-white">
        <h1 className="font-bold text-2xl py-4 text-left">Comments</h1>

        <div className="flex justify-between text-gray-600 text-lg">
          <h1>Comments</h1>
          <h1>Date</h1>
        </div>

        <div className="h-1 bg-gray-300 my-4"></div>

        <p className="text-gray-700 text-justify leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation.
        </p>
      </div>
    </div>
  );
};

export default PopularProducts;