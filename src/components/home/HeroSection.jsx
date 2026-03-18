// import React from 'react'

// const HeroSection = ({
//   title = "Welcome to my online store",
//   subtitle = "Best products at best prices",
//   buttonText = "Shop Now"
// }) => {
//   return (
//     <div className="px-6 py-10 max-w-7xl mx-auto relative top-40 ">
//       <div className="text-center px-4">
//         <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
//           {title}
//         </h1>

//         <p className="text-lg md:text-xl text-gray-300 mb-6">
//           {subtitle}
//         </p>

//         <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
//           {buttonText}
//         </button>
//       </div>
//     </div>
//   )
// }

// export default HeroSection


// import React from 'react'

// const HeroSection = ({
//   title = "Welcome to my online store",
//   subtitle = "Best products at best prices",
//   buttonText = "Shop Now"
// }) => {
//   return (
//     <div
//       className="relative h-screen bg-cover bg-center flex items-center justify-center"
//       style={{
//         backgroundImage: "url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da')"
//       }}
//     >
//       {/* Dark overlay */}
//       <div className="absolute inset-0 bg-black bg-opacity-60"></div>

//       {/* Content */}
//       <div className="relative text-center px-4 z-10">
//         <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
//           {title}
//         </h1>

//         <p className="text-lg md:text-xl text-gray-300 mb-6">
//           {subtitle}
//         </p>

//         <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-red-800 transition">
//           {buttonText}
//         </button>
//       </div>
//     </div>
//   )
// }

// export default HeroSection



// import React from "react";
// import { useNavigate } from "react-router-dom";

// const HeroSection = () => {

//   const navigate = useNavigate();

//   return (
//     <div
//       className="relative h-screen bg-cover bg-center flex items-center justify-center"
//       style={{
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da')"
//       }}
//     >

//       <div className="absolute inset-0 bg-black bg-opacity-60"></div>

//       <div className="relative text-center z-10">

//         <h1 className="text-5xl font-bold text-white mb-6">
//           Welcome To Online Shop
//         </h1>
//         <p className="text-lg md:text-xl text-gray-300 mb-6">
//           Best products at best prices
//         </p>

//         <div className="flex gap-6 justify-center">

//           {/* MEN BUTTON */}
//           <button
//             onClick={() => navigate("/men-products")}
//             className="bg-white text-black px-8 py-3 rounded-lg font-semibold"
//           >
//             Shop Men
//           </button>

//           {/* WOMEN BUTTON */}
//           <button
//             onClick={() => navigate("/women-products")}
//             className="bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold"
//           >
//             Shop Women
//           </button>

//         </div>

//       </div>
//     </div>
//   );
// };

// export default HeroSection;
import React from "react";
import { useNavigate } from "react-router-dom";

const HeroSection = ({
  title = "Welcome To Online Shop",
  subtitle = "Best products at best prices",
  bgImage = "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
}) => {

  const navigate = useNavigate();

  return (
    <div
      className="relative h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `url(${bgImage})`
      }}
    >

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>

      {/* Content */}
      <div className="relative text-center z-10 px-4">
{/* 
        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 
               transition-all duration-700 
               animate-[fadeZoom_1.2s_ease-in-out]">
  {title}
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-2xl text-gray-300 mb-8">
          {subtitle}
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">

          {/* MEN BUTTON */}
          <button
            onClick={() => navigate("/men-products")}
            className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition duration-300"
          >
            Shop Men
          </button>

          {/* WOMEN BUTTON */}
          <button
            onClick={() => navigate("/women-products")}
            className="bg-pink-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-pink-700 transition duration-300"
          >
            Shop Women
          </button>

        </div>

      </div>
    </div>
  );
};

export default HeroSection;