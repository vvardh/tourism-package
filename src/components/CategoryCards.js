// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/CategoryCards.css";


// const CategoryCards = ({ categories }) => {
//   const navigate = useNavigate();

//   const handleSeeMore = (category) => {
//     navigate(`/category/${category}`); // go to category page
//   };

//   return (
//     <div className="container">
//       <div className="row g-4 justify-content-center">
//         {categories.map((cat, index) => (
//           <div
//             key={index}
//             className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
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
//                     See More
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



// Updated CategoryCards.js with scroll animations
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CategoryCards.css";

const CategoryCards = ({ categories }) => {
  const navigate = useNavigate();
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardRefs.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  const handleSeeMore = (category) => {
    navigate(`/category/${category}`);
  };

  return (
    <div className="container">
      <div className="row g-4 justify-content-center">
        {categories.map((cat, index) => (
          <div
            key={index}
            ref={el => cardRefs.current[index] = el}
            className="col-12 col-md-6 col-lg-4 d-flex justify-content-center category-card-item"
            style={{ transitionDelay: `${index * 0.1}s` }}
          >
            <div className="card card-hover position-relative border-0 overflow-hidden text-center">
              <img
                src={cat.image}
                alt={cat.title}
                className="card-img-top img-fluid"
              />
              <div className="card-overlay position-absolute bottom-0 start-0 w-100 text-white">
                <div className="overlay-content text-center p-3">
                  <h4 className="fw-bold mb-2">{cat.title}</h4>
                  <p className="small mb-3">{cat.description}</p>
                  <button
                    className="btn btn-dark rounded-pill px-4 py-2 shadow"
                    onClick={() => handleSeeMore(cat.title)}
                  >
                    Explore Now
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
