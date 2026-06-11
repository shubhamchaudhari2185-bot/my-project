// // import React from 'react'
// // import"./app.css"

// // const Navbar = () => {
// //   return (
// //     <div className="navbar">
// //       <div className='logo'>My app</div>
// //       <ul className="nav-links">
// //         <li><a href="#">Home</a></li>
// //         <li><a href="#">About</a></li>
// //         <li><a href="#">Services</a></li>
// //         <li><a href="#">Contact</a></li>
// //       </ul>
// //     </div>
// //   )
// // }

// // export default Navbar

// // 
// import React, { useState } from "react";
// import { Link } from "react-router-dom";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <>
//       {/* NAVBAR */}
//       <nav className="bg-gray-900 text-white px-6 py-4">
//         <div className="flex items-center justify-between">

//           {/* Logo */}
//           <div className="text-2xl font-bold">
//             Online Shop
//           </div>

//           {/* Hamburger Button (Mobile) */}
//           <button
//             onClick={() => setIsOpen(true)}
//             className="md:hidden text-3xl focus:outline-none"
//           >
//             ☰
//           </button>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-6">
//             <Link to="/" className="hover:text-yellow-400">HOME</Link>
//             <Link to="/about" className="hover:text-yellow-400">ABOUT</Link>
//             <Link to="/products" className="hover:text-yellow-400">PRODUCTS</Link>
//             <Link to="/cart" className="hover:text-yellow-400">CART</Link>
//             <Link to="/contact" className="hover:text-yellow-400">CONTACT</Link>
//             <Link to="/sign-up" className="hover:text-yellow-400">SIGN UP</Link>

//             <input
//               type="text"
//               placeholder="Search"
//               className="px-3 py-1 rounded text-black"
//             />
//           </div>
//         </div>
//       </nav>

//       {/* OVERLAY */}
//       <div
//         className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
//           isOpen ? "opacity-100 visible" : "opacity-0 invisible"
//         }`}
//         onClick={() => setIsOpen(false)}
//       ></div>

//       {/* SLIDING SIDEBAR */}
//       <div
//         className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-50 transform transition-transform duration-300 ${
//           isOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         {/* Close Button */}
//         <div className="flex justify-between items-center p-4 border-b border-gray-700">
//           <h2 className="text-xl font-bold">My Dashboard</h2>
//           <button
//             onClick={() => setIsOpen(false)}
//             className="text-2xl"
//           >
//             ✖
//           </button>
//         </div>

//         {/* Menu Items */}
//         <div className="flex flex-col p-4 space-y-4">
//           <Link to="/" onClick={() => setIsOpen(false)}>HOME</Link>
//           <Link to="/about" onClick={() => setIsOpen(false)}>ABOUT</Link>
//           <Link to="/products" onClick={() => setIsOpen(false)}>PRODUCTS</Link>
//           <Link to="/cart" onClick={() => setIsOpen(false)}>CART</Link>
//           <Link to="/contact" onClick={() => setIsOpen(false)}>CONTACT</Link>
//           <Link to="/sign-up" onClick={() => setIsOpen(false)}>SIGN UP</Link>

//           <input
//             type="text"
//             placeholder="Search"
//             className="mt-4 px-3 py-2 rounded text-black"
//           />
//         </div>
//       </div>
//     </>
//   );
// };

// export default Navbar;



import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="bg-gray-900 text-white px-6 py-4 w-full">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div className="text-2xl font-bold">
            Online Shop
          </div>

          {/* Hamburger Button (Mobile) */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-3xl focus:outline-none"
          >
            ☰
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">

            <Link to="/" className="hover:text-yellow-400">HOME</Link>

            <Link to="/about" className="hover:text-yellow-400">ABOUT</Link>

            {/* PRODUCTS DROPDOWN */}
            <div className="relative group">
              <span className="cursor-pointer hover:text-yellow-400">
                PRODUCTS
              </span>

              {/* Dropdown */}
              <div className="absolute left-0 mt-2 w-40 bg-white text-black rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                
                <Link
                  to="/men-products"
                  className="block px-4 py-2 hover:bg-gray-200"
                >
                  Men Products
                </Link>

                <Link
                  to="/women-products"
                  className="block px-4 py-2 hover:bg-gray-200"
                >
                  Women Products
                </Link>

              </div>
            </div>

            <Link to="/cart" className="hover:text-yellow-400">CART</Link>

            <Link to="/contact" className="hover:text-yellow-400">CONTACT</Link>

            <Link to="/sign-up" className="hover:text-yellow-400">SIGN UP</Link>

            
          </div>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}  
      ></div>

      {/* SLIDING SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">My Dashboard</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-2xl"
          >
            ✖
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col p-4 space-y-4">
          <Link to="/" onClick={() => setIsOpen(false)}>HOME</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>ABOUT</Link>

          <Link to="/men-products" onClick={() => setIsOpen(false)}>
            Men Products
          </Link>

          <Link to="/women-products" onClick={() => setIsOpen(false)}>
            Women Products
          </Link>

          <Link to="/cart" onClick={() => setIsOpen(false)}>CART</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>CONTACT</Link>
          <Link to="/sign-up" onClick={() => setIsOpen(false)}>SIGN UP</Link>

        
        </div>
      </div>
    </>
  );
};

export default Navbar;