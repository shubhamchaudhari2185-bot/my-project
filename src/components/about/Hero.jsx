// import React, { useState } from "react";

// const About = () => {

//   const [reviews, setReviews] = useState([
//     {
//       name: "Rahul Sharma",
//       text: "Amazing quality clothes and fast delivery. Highly recommended!",
//     },
//     {
//       name: "Priya Patel",
//       text: "Best online shop for trendy fashion. I love the collection!",
//     },
//     {
//       name: "Amit Verma",
//       text: "Affordable price and great customer service.",
//     },
//   ]);

//   const [name, setName] = useState("");
//   const [text, setText] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!name || !text) return;

//     const newReview = { name, text };

//     setReviews([...reviews, newReview]);

//     setName("");
//     setText("");
//   };

//   return (
//     <div className="bg-gray-50">

//       {/* Hero Section */}
//       <div className="relative h-[400px]">
//         <img
//           src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
//           alt="shop"
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Shop Intro */}
//       <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
//         <img
//           src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f"
//           alt="clothing"
//           className="rounded-xl shadow-lg"
//         />

//         <div>
//           <h2 className="text-3xl font-bold mb-4">Who We Are</h2>

//           <p className="text-gray-600 leading-7">
//             Welcome to <span className="font-bold">Online Shop</span>.
//             We provide the best fashion collection for
//             <span className="font-semibold"> Men & Women</span>.
//           </p>

//           <p className="text-gray-600 mt-4">
//             We focus on customer satisfaction, fast delivery,
//             and modern fashion styles.
//           </p>
//         </div>
//       </div>

//       {/* Review Form */}

//       <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow mb-10">
//         <h2 className="text-2xl font-bold mb-4 text-center">
//           Leave a Review
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           <input
//             type="text"
//             placeholder="Your Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full border p-3 rounded-lg"
//           />

//           <textarea
//             placeholder="Write your review..."
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             className="w-full border p-3 rounded-lg"
//           />

//           <button
//             type="submit"
//             className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
//           >
//             Submit Review
//           </button>

//         </form>
//       </div>

//       {/* Reviews Section */}

//       <div className="bg-white py-16">
//         <h2 className="text-center text-3xl font-bold mb-10">
//           Customer Reviews
//         </h2>

//         <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">
//           {reviews.map((review, index) => (
//             <div
//               key={index}
//               className="bg-gray-100 p-6 rounded-xl shadow hover:scale-105 transition"
//             >
//               <h3 className="font-bold text-lg">{review.name}</h3>
//               <p className="text-gray-600 mt-2">{review.text}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Location Section */}

//       <div className="py-16 bg-gray-50">
//         <h2 className="text-center text-3xl font-bold mb-10">
//           Visit Our Shop
//         </h2>

//         <div className="max-w-6xl mx-auto px-6">
//           <p className="text-gray-600">
//             Online Shop Fashion Store
//           </p>

//           <p className="text-gray-600">
//             2127, 1st Floor, Palladium Mall, Ahmedabad, Gujarat
//           </p>

//           <p className="text-gray-600 mt-2">
//             Open: 10 AM - 9 PM (Mon-Sat), 11 AM - 7 PM (Sun)
//           </p>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default About;

import React, { useState } from "react";

const About = () => {

  const [reviews, setReviews] = useState([
    {
      name: "Rahul Sharma",
      text: "Amazing quality clothes and fast delivery. Highly recommended!",
    },
    {
      name: "Priya Patel",
      text: "Best online shop for trendy fashion. I love the collection!",
    },
    {
      name: "Amit Verma",
      text: "Affordable price and great customer service.",
    },
  ]);

  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !text) return;

    const newReview = { name, text };

    setReviews([...reviews, newReview]);

    setName("");
    setText("");
  };

  return (
    <div className="bg-black text-white">

      {/* Hero Section */}
      <div className="relative h-[400px]">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
          alt="shop"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-5xl font-extrabold">About Us</h1>
        </div>
      </div>

      {/* Shop Intro */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f"
          alt="clothing"
          className="rounded-xl shadow-lg hover:scale-105 transition"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>

          <p className="text-gray-300 leading-7">
            Welcome to <span className="font-bold text-white">Online Shop</span>.
            We provide the best fashion collection for
            <span className="font-semibold text-white"> Men & Women</span>.
          </p>

          <p className="text-gray-400 mt-4">
            We focus on customer satisfaction, fast delivery,
            and modern fashion styles.
          </p>
        </div>
      </div>

      {/* Review Form */}
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow mb-10 border border-white/20">
        <h2 className="text-2xl font-bold mb-4 text-center">
          Leave a Review
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent border border-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
          />

          <textarea
            placeholder="Write your review..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full bg-transparent border border-gray-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
          />

          <button
            type="submit"
            className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            Submit Review
          </button>

        </form>
      </div>

      {/* Reviews Section */}
      <div className="py-16">
        <h2 className="text-center text-3xl font-bold mb-10">
          Customer Reviews
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow hover:scale-105 transition border border-white/20"
            >
              <h3 className="font-bold text-lg">{review.name}</h3>
              <p className="text-gray-300 mt-2">{review.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Location Section */}
      <div className="py-16 bg-black border-t border-gray-800">
        <h2 className="text-center text-3xl font-bold mb-10">
          Visit Our Shop
        </h2>

        <div className="max-w-6xl mx-auto px-6 text-gray-300">
          <p>Online Shop Fashion Store</p>

          <p className="mt-2">
            2127, 1st Floor, Palladium Mall, Ahmedabad, Gujarat
          </p>

          <p className="mt-2 text-gray-400">
            Open: 10 AM - 9 PM (Mon-Sat), 11 AM - 7 PM (Sun)
          </p>
        </div>
      </div>

    </div>
  );
};

export default About;