import React, { useContext } from 'react'
import { BsFillCartFill } from "react-icons/bs";
import ABC from './components/login/Context';



const Cart = () => {
  let { REMOVEtOCART, sold } = useContext(ABC)
  return (
    <div className="p-10">



      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {sold.length === 0 ? <h1>your cart is empty</h1> : ""}

        {sold.map((data) => {
          return (
            <div
              key={data.id}
              className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 duration-300"
            >

              <img
                src={data.image}
                alt={data.name}
                className="w-full h-60 object-cover transition-transform duration-500 hover:scale-110"
              />

              <div className="p-4">

                <h2 className="text-lg font-bold">
                  {data.name}
                </h2>

                <p className="text-gray-500">
                  {data.category}
                </p>

                <div className="flex justify-between items-center mt-3">

                  <span className="text-green-600 font-bold text-lg">   
                    ₹{data.price}
                  </span>

                  <button className="bg-black text-white px-4 py-1 rounded" onClick={() => REMOVEtOCART(data.id)}>
                    Remove
                  </button>

                </div>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  )
}

export default Cart


// import React, { useContext } from 'react'
// import { BsFillCartFill } from "react-icons/bs";
// import ABC from './components/login/Context';

// const Cart = () => {

//   const { REMOVEtOCART, sold } = useContext(ABC);

//   return (
//     <div className="p-10">

//       <h1 className="text-4xl font-bold text-center mb-10 flex justify-center items-center gap-3">
//         <BsFillCartFill /> My Cart
//       </h1>

//       {sold.length === 0 ? (
//         <h2 className="text-center text-xl text-gray-500">
//           Your cart is empty
//         </h2>
//       ) : (

//         <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">

//           {sold.filter((item) => item).map((data) => (

//             <div
//               key={data.id}
//               className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 duration-300"
//             >

//               <img
//                 src={data.image}
//                 alt={data.name}
//                 className="w-full h-60 object-cover transition-transform duration-500 hover:scale-110"
//               />

//               <div className="p-4 text-center">

//                 <h2 className="text-lg font-bold">
//                   {data.name}
//                 </h2>

//                 <p className="text-gray-500">
//                   {data.category}
//                 </p>

//                 <p className="text-green-600 font-bold text-lg mt-2">
//                   ₹{data.price}
//                 </p>

//                 <button
//                   className="bg-black text-white px-4 py-1 rounded mt-3"
//                   onClick={() => REMOVEtOCART(data.id)}
//                 >
//                   Remove
//                 </button>

//               </div>

//             </div>

//           ))}

//         </div>

//       )}

//     </div>
//   )
// }

// export default Cart
