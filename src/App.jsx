// import React from "react";    
// import Navbar from "./Navbar";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./Home";
// import About from "./About";
// import Men from "./Men";
// import Women from "./Women";
// import Contact from "./Contact";
// import SignUp from "./SignUp";  
// import "./App.css";


// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />   

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} /> 
//         <Route path="/Men" element={<Men />} />
//         <Route path="/Women" element={<Women />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/sign-up" element={<SignUp />} />
//       </Routes>       
//     </BrowserRouter>      
//   );
// }

// export default App;

// import React, { useState } from "react";
// import Navbar from "./Navbar";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./Home";
// import About from "./About";
// import Products from "./Products";
// import Cart from "./Cart";
// import Contact from "./Contact";
// import SignUp from "./SignUp";
// import MenProducts from "./components/MenProducts";
// import WomenProduct from "./components/WomenProduct";
// import Footer  from "./footer";
// import ABC from "./components/login/Context";



// const App =()=> {

//   let [sold, setSold] = useState([])

//   let ADDTOCART = (value)=>{
//     let add = sold.find((aa)=> aa.id === value.id)
//     setSold([...sold, value])
//   }

//   let REMOVEtOCART=(value)=>{
//     let rmv= sold.filter((rr)=> rr.id !== value)
//     setSold(rmv)
//   }


//   return (
//     <div>
//     <ABC.Provider value={{sold, setSold, ADDTOCART, REMOVEtOCART}}>
//       <BrowserRouter>
//           <Navbar />

//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/products" element={<Products />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/sign-up" element={<SignUp />} />
//             <Route path="/men-products" element={<MenProducts />} />
//             <Route path="/women-products" element={<WomenProduct />} />
//           </Routes>
//            <Footer />   
//     </BrowserRouter> 
//     </ABC.Provider>
// </div>

//   );
// }

// export default App;

import React, { useState } from "react";
import Navbar from "./Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Products from "./Products";
import Cart from "./Cart";
import Contact from "./Contact";
import SignUp from "./SignUp";
import MenProducts from "./components/MenProducts";
import WomenProduct from "./components/WomenProduct";
import Footer from "./footer";
import ABC from "./components/login/Context";

const App = () => {

  const [sold, setSold] = useState([]);

  const ADDTOCART = (value) => {
    setSold([...sold, value]);
  };

  const REMOVEtOCART = (id) => {
    const rmv = sold.filter((item) => item.id !== id);       
    setSold(rmv);
  };

  return (
    <ABC.Provider value={{ sold, setSold, ADDTOCART, REMOVEtOCART }}>

      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/men-products" element={<MenProducts />} />
          <Route path="/women-products" element={<WomenProduct />} />

        </Routes>

        <Footer />

      </BrowserRouter>

    </ABC.Provider>
  );
};

export default App;

