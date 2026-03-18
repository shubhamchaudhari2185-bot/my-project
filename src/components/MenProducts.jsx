// import React from "react";
// import ProductData from "../pages/DataDetails";


// const MenProducts = () => {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
//       {ProductData.map((item) => {
//         console.log(item)
    
//         return (
          
         
//           <div
//             key={item.id}
//             className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
//           >
//             <img
//               src={item.image}
//               alt={item.name}
//               className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
//             />


//             <div className="p-4">
//               <h2 className="text-lg font-semibold">{item.name}</h2>

//               <p className="text-gray-500 text-sm">{item.category}</p>

//               <p className="text-green-600 font-bold text-lg mt-2">
//                 ₹{item.price}
//               </p>

//               <button className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800">
//                 Add to Cart
//               </button>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default MenProducts;

// 
// import React from "react";
// import ProductData from "../pages/DataDetails";

// const MenProducts = () => {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-6 bg-gray-100">

//       {ProductData.map((item) => {
//         return (
//           <div
//             key={item.id}
//             className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 overflow-hidden group"
//           >

//             {/* Image */}
//             <div className="overflow-hidden">
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
//               />
//             </div>

//             {/* Content */}
//             <div className="p-4">

//               <h2 className="text-lg font-semibold group-hover:text-blue-600 transition">
//                 {item.name}
//               </h2>

//               <p className="text-gray-500 text-sm">
//                 {item.category}
//               </p>

//               <p className="text-green-600 font-bold text-lg mt-2">
//                 ₹{item.price}
//               </p>

//               <button className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300">
//                 Add to Cart
//               </button>

//             </div>

//           </div>
//         );
//       })}

//     </div>
//   );
// };

// export default MenProducts;
// import React, { useContext } from "react";
// import ProductData from "../pages/DataDetails";
// import ABC from '../../src/components/login/Context'

// const MenProducts = () => {


//   let {ADDTOCART} = useContext(ABC)
//   return (
//     <div className="p-10">

//       <h1 className="text-4xl font-bold text-center mb-10">
//         Men Collection
//       </h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">

//         {ProductData.map((data) => {
//           return (
//             <div
//               key={data.id}
//               className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 duration-300"
//             >

//               <img
//                 src={data.image}
//                 alt={data.name}
//                 className="w-full h-60 object-cover transition-transform duration-500 hover:scale-110"
//               />

//               <div className="p-4">

//                 <h2 className="text-lg font-bold">
//                   {data.name}
//                 </h2>

//                 <p className="text-gray-500">
//                   {data.category}
//                 </p>

//                 <div className="flex justify-between items-center mt-3">

//                   <span className="text-green-600 font-bold text-lg">
//                     ₹{data.price}
//                   </span>

//                   <button className="bg-black text-white px-4 py-1 rounded" onClick={()=>ADDTOCART(data)}>
//                     Add
//                   </button>

//                 </div>

//               </div>

//             </div>
//           );
//         })}

//       </div>

//     </div>
//   );
// };

// export default MenProducts;
// import React, { useContext, useState } from "react";
// import ProductData from "../pages/DataDetails";
// import ABC from "../../src/components/login/Context";

// const MenProducts = () => {

//   const { ADDTOCART } = useContext(ABC);
//   const [product, setProduct] = useState(null);

//   return (
//     <div className="p-10">

//       <h1 className="text-4xl font-bold text-center mb-10">
//         Men Collection
//       </h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">

//         {ProductData.map((data) => (
//           <div
//             key={data.id}
//             className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 duration-300"
//           >

//             <img
//               src={data.image}
//               alt={data.name}
//               className="w-full h-60 object-cover cursor-pointer"
//               onClick={() => setProduct(data)}
//             />

//             <div className="p-4 text-center">

//               <h2 className="text-lg font-bold">
//                 {data.name}
//               </h2>

             
//               <button
//               className="bg-black text-white px-6 py-2 rounded mt-4"
//               onClick={() => ADDTOCART(data)}
//             >
//               Add To Cart
//             </button>

//             </div>

//           </div>
//         ))}

//       </div>

//       {/* Product Popup */}

//       {product && (

//         <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center">

//           <div className="bg-white p-6 rounded-xl w-[420px] relative text-center">

//             <button
//               className="absolute top-2 right-3 text-xl"
//               onClick={() => setProduct(null)}
//             >
//               ❌
//             </button>

//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-80 object-cover rounded"
//             />

//             <h2 className="text-2xl font-bold mt-4">
//               {product.name}
//             </h2>

//             <p className="text-gray-600 mt-2">
//               {product.description}
//             </p>

//             <p className="text-green-600 text-xl font-bold mt-2">
//               ₹{product.price}
//             </p>

            
//           </div>

//         </div>

//       )}

//     </div>
//   );
// };

// export default MenProducts;

// import React, { useContext, useState } from "react";
// import ProductData from "../pages/DataDetails";
// import ABC from "../../src/components/login/Context";

// const MenProducts = () => {

//   const { ADDTOCART } = useContext(ABC);
//   const [product, setProduct] = useState(null);
//   const [size, setSize] = useState("");

//   const sizes = ["S", "M", "L", "XL", "XXL", "XXXL"];

//   return (
//     <div className="p-10">

//       <h1 className="text-4xl font-bold text-center mb-10">
//         Men Collection
//       </h1>

//       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">

//         {ProductData.map((data) => (
//           <div
//             key={data.id}
//             className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 duration-300"
//           >

//             <img
//               src={data.image}
//               alt={data.name}
//               className="w-full h-60 object-cover cursor-pointer"
//               onClick={() => {
//                 setProduct(data);
//                 setSize("");
//               }}
//             />

//             <div className="p-4 text-center">

//               <h2 className="text-lg font-bold">
//                 {data.name}
//               </h2>

//               <button
//                 className="bg-black text-white px-6 py-2 rounded mt-4"
//                 onClick={() => ADDTOCART(data)}
//               >
//                 Add To Cart
//               </button>

//             </div>

//           </div>
//         ))}

//       </div>

//       {/* Product Popup */}

//       {product && (

//         <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center">

//           <div className="bg-white p-6 rounded-xl w-[450px] relative text-center">

//             <button
//               className="absolute top-2 right-3 text-xl"
//               onClick={() => setProduct(null)}
//             >
//               ❌
//             </button>

//             <img
//               src={product.image}
//               alt={product.name}
//               className="w-full h-80 object-cover rounded"
//             />

//             <h2 className="text-2xl font-bold mt-4">
//               {product.name}
//             </h2>

//             <p className="text-gray-600 mt-2">
//               {product.description}
//             </p>

//             <p className="text-green-600 text-xl font-bold mt-2">
//               ₹{product.price}
//             </p>

//             {/* SIZE SELECTION */}

//             <div className="mt-4">
//               <p className="font-semibold mb-2">Select Size</p>

//               <div className="flex flex-wrap justify-center gap-2">

//                 {sizes.map((s) => (
//                   <button
//                     key={s}
//                     onClick={() => setSize(s)}
//                     className={`px-3 py-1 border rounded 
//                       ${size === s ? "bg-black text-white" : "bg-white"}
//                     `}
//                   >
//                     {s}
//                   </button>
//                 ))}

//               </div>

//             </div>

//             <button
//               className="bg-black text-white px-6 py-2 rounded mt-5"
//               onClick={() => ADDTOCART({ ...product, size })}
//             >
//               Add To Cart
//             </button>

//           </div>

//         </div>

//       )}

//     </div>
//   );
// };

// export default MenProducts;

import React, { useContext, useState } from "react";
import ProductData from "../pages/DataDetails";
import ABC from "../../src/components/login/Context";

const MenProducts = () => {

  const { ADDTOCART } = useContext(ABC);

  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("");

  // SEARCH + CATEGORY STATE
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const sizes = ["S", "M", "L", "XL", "XXL", "XXXL"];

  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Men Collection
      </h1>

      {/* SEARCH + FILTER */}

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

        {/* SEARCH BAR */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded w-full md:w-1/3"
        />

        {/* CATEGORY FILTER */}
        {/* <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-4 py-2 rounded"
        >
          <option value="All">All</option>
          <option value="Shirt">Shirt</option>
          <option value="Tshirt">Tshirt</option>
          <option value="Jeans">Jeans</option>
          <option value="Jacket">Jacket</option>
        </select> */}

      </div>

      {/* PRODUCT GRID */}

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {ProductData
          .filter((item) => {

            const matchSearch = item.name
              .toLowerCase()
              .includes(search.toLowerCase());

            const matchCategory =
              category === "All" || item.category === category;

            return matchSearch && matchCategory;

          })
          .map((data) => (

            <div
              key={data.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 duration-300"
            >

              <img
                src={data.image}
                alt={data.name}
                className="w-full h-60 object-cover cursor-pointer"
                onClick={() => {
                  setProduct(data);
                  setSize("");
                }}
              />

              <div className="p-4 text-center">

                <h2 className="text-lg font-bold">
                  {data.name}
                </h2>

                <button
                  className="bg-black text-white px-6 py-2 rounded mt-4"
                  onClick={() => ADDTOCART(data)}
                >
                  Add To Cart
                </button>

              </div>

            </div>

          ))}

      </div>

      {/* PRODUCT POPUP */}

      {product && (

        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center">

          <div className="bg-white p-6 rounded-xl w-[450px] relative text-center">

            <button
              className="absolute top-2 right-3 text-xl"
              onClick={() => setProduct(null)}
            >
              ❌
            </button>

            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-cover rounded"
            />

            <h2 className="text-2xl font-bold mt-4">
              {product.name}
            </h2>

            <p className="text-gray-600 mt-2">
              {product.description}
            </p>

            <p className="text-green-600 text-xl font-bold mt-2">
              ₹{product.price}
            </p>

            {/* SIZE SELECT */}

            <div className="mt-4">
              <p className="font-semibold mb-2">Select Size</p>

              <div className="flex flex-wrap justify-center gap-2">

                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-3 py-1 border rounded 
                    ${size === s ? "bg-black text-white" : "bg-white"}`}
                  >
                    {s}
                  </button>
                ))}

              </div>
            </div>

            <button
              className="bg-black text-white px-6 py-2 rounded mt-5"
              onClick={() => ADDTOCART({ ...product, size })}
            >
              Add To Cart
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

export default MenProducts;


          