// import React, { useRef } from "react";
// import "./ProductSlider.css";
// import NewArrivals from "../../Pages/NewArrivals";

// const ProductSlider = ({ products }) => {
//   const sliderRef = useRef(null);

//   const scroll = (direction) => {
//     const { current } = sliderRef;
//     if (direction === "left") {
//       current.scrollBy({ left: -300, behavior: "smooth" });
//     } else {
//       current.scrollBy({ left: 300, behavior: "smooth" });
//     }
//   };

//   return (
//     <div className="product-slider-container">
//       <h2 className="slider-title">New Arrivals</h2>
//       <div className="slider-wrapper">
//         <button className="slide-btn left" onClick={() => scroll("left")}>
//           &#10094;
//         </button>
//         <div className="slider" ref={sliderRef}>
//             <NewArrivals />
//           {/* {products.map((product) => (
//             <div key={product.id} className="product-card">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="product-image"
//               />
//               <h3>{product.name}</h3>
//               <p>KES {product.price}</p>
//             </div>
//           ))} */}
//         </div>
//         <button className="slide-btn right" onClick={() => scroll("right")}>
//           &#10095;
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductSlider;
