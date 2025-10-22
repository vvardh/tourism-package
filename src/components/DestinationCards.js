
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { Card, Button } from "react-bootstrap";

// const DestinationCards = ({ destinations }) => {
//   const navigate = useNavigate();

//   return (
//     <div className="row g-4 justify-content-center">
//       {destinations.map((dest) => (
//         <div
//           key={dest.id}
//           className="col-12 col-md-6 col-lg-4 d-flex justify-content-center"
//         >
//           <Card
//             className="shadow-lg border-0 rounded-4 overflow-hidden position-relative"
//             style={{ width: "22rem", borderRadius: "20px" }}
//           >
//             {/* Destination Image */}
//             <Card.Img
//               variant="top"
//               src={dest.images[0]?.url}
//               alt={dest.city}
//               style={{ height: "250px", objectFit: "cover" }}
//             />

//             {/* Overlay with text and button */}
//             <div
//               className="position-absolute bottom-0 w-100 d-flex justify-content-between align-items-center px-3 py-2"
//               style={{
//                 background:
//                   "linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0))",
//                 color: "white",
//               }}
//             >
//               <h5 className="mb-0 fw-bold">{dest.city}</h5>
//               <Button
//                 variant="light"
//                 size="sm"
//                 className="rounded-pill px-3 fw-semibold"
//                 onClick={() => navigate(`/destination/${dest.id}`)}
//               >
//                 View Details
//               </Button>
//             </div>
//           </Card>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default DestinationCards;


// Updated DestinationCards.js with enhanced animations
import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Button } from "react-bootstrap";
import "../styles/DestinationList.css";

const DestinationCards = ({ destinations }) => {
  const navigate = useNavigate();
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('card-visible');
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

  return (
    <div className="row g-4 justify-content-center">
      {destinations.map((dest, index) => (
        <div
          key={dest.id}
          ref={el => cardRefs.current[index] = el}
          className="col-12 col-md-6 col-lg-4 d-flex justify-content-center destination-card-item"
          style={{ transitionDelay: `${index * 0.1}s` }}
        >
          <Card
            className="shadow-lg border-0 rounded-4 overflow-hidden position-relative premium-destination-card"
            style={{ width: "22rem", borderRadius: "20px" }}
          >
            {/* Destination Image */}
            <Card.Img
              variant="top"
              src={dest.images[0]?.url}
              alt={dest.city}
              style={{ height: "250px", objectFit: "cover" }}
              className="card-image-hover"
            />

            {/* Enhanced Overlay */}
            <div
              className="position-absolute bottom-0 w-100 d-flex justify-content-between align-items-center px-3 py-2 premium-card-overlay"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0))",
                color: "white",
              }}
            >
              <h5 className="mb-0 fw-bold">{dest.city}</h5>
              <Button
                variant="light"
                size="sm"
                className="rounded-pill px-3 fw-semibold premium-view-btn"
                onClick={() => navigate(`/destination/${dest.id}`)}
              >
                Explore
              </Button>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
};

export default DestinationCards;