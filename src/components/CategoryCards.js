import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CategoryCards.css";


const CategoryCards = ({ categories }) => {
  const navigate = useNavigate();

  const handleSeeMore = (category) => {
    navigate(`/category/${category}`); // go to category page
  };

  return (
    <div className="container">
      <div className="row g-4 justify-content-center">
        {categories.map((cat, index) => (
          <div
            key={index}
            className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
          >
            <div className="card card-hover position-relative border-0 overflow-hidden text-center" style={{ height: "420px", width: "350px" }}>
              <img
                src={cat.image}
                alt={cat.title}
                className="card-img-top img-fluid"
              />
              <div className="card-overlay position-absolute bottom-0 start-0 w-100 h-100 text-white">
                <h4 className="overlay-title" style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{cat.title}</h4>
                <div className="overlay-content text-center p-3">
                  <h4 className="fw-bold mb-2" style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{cat.title}</h4>
                  <p className="small mb-3" style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{cat.description}</p>
                  <button
                    className="btn rounded-pill px-4 py-2 shadow" style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
                    onClick={() => handleSeeMore(cat.title)}
                  >
                    See More
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryCards;



// Updated CategoryCards.js with scroll animations
// import React, { useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/CategoryCards.css";

// const CategoryCards = ({ categories }) => {
//   const navigate = useNavigate();
//   const cardRefs = useRef([]);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('visible');
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     cardRefs.current.forEach((card) => {
//       if (card) observer.observe(card);
//     });

//     return () => {
//       cardRefs.current.forEach((card) => {
//         if (card) observer.unobserve(card);
//       });
//     };
//   }, []);

//   const handleSeeMore = (category) => {
//     navigate(`/category/${category}`);
//   };

//   return (
//     <div className="container">
//       <div className="row g-4 justify-content-center">
//         {categories.map((cat, index) => (
//           <div
//             key={index}
//             ref={el => cardRefs.current[index] = el}
//             className="col-12 col-md-6 col-lg-4 d-flex justify-content-center category-card-item"
//             style={{ transitionDelay: `${index * 0.1}s` }}
//           >
//             <div className="card card-hover position-relative border-0 overflow-hidden text-center">
//               <img
//                 src={cat.image}
//                 alt={cat.title}
//                 className="card-img-top img-fluid"
//               />
//               <div className="card-overlay position-absolute bottom-0 start-0 w-100 text-white">
//                 <div className="overlay-content text-center p-3">
//                   <h4 className="fw-bold mb-2">{cat.title}</h4>
//                   <p className="small mb-3">{cat.description}</p>
//                   <button
//                     className="btn btn-dark rounded-pill px-4 py-2 shadow"
//                     onClick={() => handleSeeMore(cat.title)}
//                   >
//                     Explore Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryCards;

// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../styles/CategoryCards.css";
// import categoriesData from "../data/categoriesData";


// const CategoryCards = () => {
//   return (
//     <div className="d-flex align-items-center justify-content-center min-vh-100 bg-dark">
//       <div className="container">
//         <div className="row g-4 justify-content-center">
//           {categoriesData.map((card, index) => (
//             <div
//               key={index}
//               className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
//             >
//               <div className="card-container position-relative overflow-hidden">
//                 <div className="image-wrapper">
//                   <img
//                     src={card.image}
//                     alt={card.title}
//                     className="card-image img-fluid"
//                   />
//                 </div>
//                 <div className="overlay"></div>
//                 <div className="card-content text-center text-white px-4">
//                   <h3 className="title fw-bold">{card.title}</h3>
//                   <p className="description">{card.description}</p>
//                   <button className="btn btn-dark rounded-pill shadow-sm">
//                     Explore Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
        
//       </div>
//     </div>
//   );
// };

// export default CategoryCards;


// import React from "react";
// import "../styles/CategoryCards.css";

// const CategoryCards = ({ categories }) => {
//   return (
//     <div className="container py-5">
//       <div className="row g-4 justify-content-center">
//         {categories.map((card, index) => (
//           <div
//             key={index}
//             className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
//           >
//             <div className="card-container position-relative overflow-hidden">
//               {/* Image */}
//               <div className="image-wrapper">
//                 <img
//                   src={card.image}
//                   alt={card.title}
//                   className="card-image img-fluid"
//                 />
//               </div>

//               {/* Overlay */}
//               <div className="overlay"></div>

//               {/* Content */}
//               <div className="card-content text-center text-white px-4">
//                 <h3 className="title fw-bold">{card.title}</h3>
//                 <p className="description">{card.description}</p>
//                 <button className="btn btn-dark rounded-pill shadow-sm">
//                   Explore Now
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryCards;

// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../styles/CategoryCards.css";
// import categoriesData from "../data/categoriesData";
// import { useNavigate } from "react-router-dom";

//  const CategoryCards = ({ categories }) => {
//   const navigate = useNavigate();
//    const handleSeeMore = (category) => {
//      navigate(`/category/${category}`); // go to category page
//    };


//  return (
//     // <div className="d-flex align-items-center justify-content-center min-vh-100 bg-dark">
//     <div className="d-flex align-items-center justify-content-center py-5">
//       <div className="container">
//         <div className="row g-4 justify-content-center">
//           {categoriesData.map((card, index) => (
//             <div
//               key={index}
//               className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
//             >
//               <div className="card-container position-relative overflow-hidden">
//                 <div className="image-wrapper">
//                   <img
//                     src={card.image}
//                     alt={card.title}
//                     className="card-image img-fluid"
//                   />
//                 </div>
//                 <div className="overlay"></div>
//                 <div className="card-content text-center text-white px-4">
//                   <h3 className="title fw-bold">{card.title}</h3>
//                   <p className="description">{card.description}</p>
//                   <button className="btn btn-dark rounded-pill shadow-sm"  onClick={() => handleSeeMore(card.title)}>
//                     Explore Now
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CategoryCards;



// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../styles/CategoryCards.css";
// import categoriesData from "../data/categoriesData";
// import { useNavigate } from "react-router-dom";

// const CategoryCards = ({ categories }) => {
//   const navigate = useNavigate();

//   const handleSeeMore = (category) => {
//     navigate(`/category/${category}`); // go to category page
//   };

//   return (
//     <div className="d-flex align-items-center justify-content-center py-5">
//       <div className="container d-flex flex-wrap justify-content-center gap-4">
//         {categories.map((cat, index) => (
//           <div key={index} className="box">
//             <div className="imgBx">
//               <img src={cat.image} alt={cat.title} />
//             </div>
//             <div className="title">{cat.title}</div>
//             <div className="content">
//               <h3>{cat.title}</h3>
//               <p>{cat.description}</p>
//               <button
//                 className="read-btn"
//                 onClick={() => handleSeeMore(cat.title)}
//               >
//                 Explore Now
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryCards;


// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/CategoryCards.css";

// const CategoryCards = ({ categories }) => {
//   const navigate = useNavigate();

//   const handleSeeMore = (category) => {
//     navigate(`/category/${category}`); // Navigate to category page
//   };

//   return (
//     <div className="container my-5">
//       <div className="row g-4 justify-content-center">
//         {categories.map((cat, index) => (
//           <div
//             key={index}
//             className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
//           >
//             <div className="box position-relative overflow-hidden rounded-4">
//               <img
//                 src={cat.image}
//                 alt={cat.title}
//                 className="img-fluid w-100 h-100 object-fit-cover"
//               />
//               <div className="box-content position-absolute bottom-0 start-0 w-100 text-center text-white p-3">
//                 <h4 className="fw-bold mb-2">{cat.title}</h4>
//                 <p className="small mb-3">{cat.description}</p>
//                 <button
//                   className="btn btn-dark rounded-pill px-4 py-2 shadow"
//                   onClick={() => handleSeeMore(cat.title)}
//                 >
//                   See More
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryCards;


// import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "../styles/CategoryCards.css";
// import categoriesData from "../data/categoriesData";
// import { useNavigate } from "react-router-dom";

// const CategoryCards = ({categories}) => {
//   const navigate = useNavigate();

//   const handleSeeMore = (category) => {
//     navigate(`/category/${category}`); // go to category page
//   };

//   return (
//     <div className="d-flex align-items-center justify-content-center py-5">
//       <div className="container d-flex flex-wrap justify-content-center gap-4">
//         {categories.map((cat, index) => (
//           <div key={index} className="box">
//             <div className="imgBx">
//               <img src={cat.image} alt={cat.title} />
//             </div>
//             <div className="title">{cat.title}</div>
//             <div className="content">
//               <h3>{cat.title}</h3>
//               <p>{cat.description}</p>
//               <button
//                 className="read-btn"
//                 onClick={() => handleSeeMore(cat.title)}
//               >
//                 Explore Now
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default CategoryCards;
