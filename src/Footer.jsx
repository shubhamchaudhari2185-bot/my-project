// import React from "react";
// import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

// const Footer = () => {
//   const year = new Date().getFullYear();

//   return (
//     <footer className="bg-gray-900 text-white mt-10">

//       <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

//         {/* Shop Info */}
//         <div>
//           <h2 className="text-2xl font-bold mb-3">Online Shop</h2>
//           <p className="text-gray-400">
//             Your one stop destination for trendy fashion and quality products.
//             Discover the latest men & women fashion collections.
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h2 className="text-xl font-semibold mb-3">Quick Links</h2>

//           <ul className="space-y-2 text-gray-400">
//             <ul className="space-y-2 text-gray-400">
//   <li>
//     <Link to="/" className="hover:text-white">Home</Link>
//   </li>
//   <li>
//     <Link to="/products" className="hover:text-white">Products</Link>
//   </li>
//   <li>
//     <Link to="/about" className="hover:text-white">About</Link>
//   </li>
//   <li>
//     <Link to="/contact" className="hover:text-white">Contact</Link>
//   </li>
// </ul>
//           </ul>
//         </div>

//         {/* Categories */}
//         <div>
//           <h2 className="text-xl font-semibold mb-3">Categories</h2>

//           <ul className="space-y-2 text-gray-400">
//             <li className="hover:text-white cursor-pointer">Men Clothes</li>
//             <li className="hover:text-white cursor-pointer">Women Clothes</li>
//             <li className="hover:text-white cursor-pointer">New Arrivals</li>
//             <li className="hover:text-white cursor-pointer">Trending</li>
//           </ul>
//         </div>

//         {/* Contact + Social */}
//         <div>
//           <h2 className="text-xl font-semibold mb-3">Contact</h2>

//           <p className="text-gray-400">Email: support@onlineshop.com</p>
//           <p className="text-gray-400 mb-4">Phone: +91 9999999999</p>

//           {/* Social Icons */}
//           <div className="flex gap-4 text-2xl">

//             <a href="#" className="hover:text-pink-500">
//               <FaInstagram />
//             </a>

//             <a href="#" className="hover:text-blue-500">
//               <FaFacebook />
//             </a>

//             <a href="#" className="hover:text-green-500">
//               <FaWhatsapp />
//             </a>

//           </div>
//         </div>

//       </div>

//       {/* Bottom */}
//       <div className="text-center border-t border-gray-700 py-4 text-gray-400">
//         © {year} Online Shop. All Rights Reserved.
//       </div>

//     </footer>
//   ); 
// };

// export default Footer;
import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-10">

      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

        {/* Shop Info */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Online Shop</h2>
          <p className="text-gray-400">
            Your one stop destination for trendy fashion and quality products.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Quick Links</h2>

          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/" className="hover:text-white">Home</Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white">Products</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Categories</h2>

          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/men" className="hover:text-white">Men Clothes</Link>
            </li>
            <li>
              <Link to="/women" className="hover:text-white">Women Clothes</Link>
            </li>
            <li>
              <Link to="/new" className="hover:text-white">New Arrivals</Link>
            </li>
            <li>
              <Link to="/trending" className="hover:text-white">Trending</Link>
            </li>
          </ul>
        </div>

        {/* Contact + Social */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Contact</h2>

          <p className="text-gray-400">Email: support@onlineshop.com</p>
          <p className="text-gray-400 mb-4">Phone: +91 9999999999</p>

          {/* Social Icons */}
          <div className="flex gap-4 text-2xl">

            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-500">
              <FaInstagram />
            </a>

            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-500">
              <FaFacebook />
            </a>

            <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="hover:text-green-500">
              <FaWhatsapp />
            </a>

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="text-center border-t border-gray-700 py-4 text-gray-400">
        © {year} Online Shop. All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;