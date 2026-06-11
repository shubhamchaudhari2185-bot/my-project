import React from 'react'
import { storeData } from '../../DataDetails';

const Cards  = () => {
  console.log(storeData, "storeData in cards");
  return (
    <div className='cards'>
    <div className="  px-6 py-10 max-w-7xl mx-auto ">
      <h1 className="text-3xl font-bold text-center mb-10">
        Top Selling Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {storeData.map((item) => (
          <div
            key={item.id}
            className="bg-white text-black rounded-xl shadow-lg hover:scale-105 transition duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-60 w-full object-cover rounded-t-xl"
            />

            <div className="p-4">
              <p className="text-sm text-gray-500">{item.category}</p>
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-xl font-bold mt-2">{item.price}</p>

              
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default Cards;

// import React from 'react'

// const Cards = () => {
//   return (
//     <div>Cards</div>
//   )
// }

// export default Cards