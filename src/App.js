import { BrowserRouter, Routes, Route } from "react-router-dom";
import NorthPage from "./pages/NorthPage";
import SouthPage from "./pages/SouthPage";
import CityPage from "./pages/CityPage";
import CityDetailPage from "./pages/CityDetailPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CategoriesPage from "./pages/CategoriesPage";
import DestinationList from "./pages/DestinationList";
import DestinationDetailsPage from "./pages/DestinationDetailsPage";
import Contact from "./pages/Contact";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import 'bootstrap/dist/css/bootstrap.min.css'; // Optional - include if using Bootstrap
import './styles/universalfont.css';


function App() {
  return (
    
        <>
           <Navbar/>
         
        <Routes>
          
      <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      {/* North and South region pages */}
      <Route path="/northpage" element={<NorthPage />} />
      <Route path="/southpage" element={<SouthPage />} />

      {/* CityPage comes first to match /city/:stateName */}
      <Route path="/city/:stateName" element={<CityPage />} />

      {/* CityDetailPage comes second to match /city/:stateName/:cityName */}
      <Route path="/city/:stateName/:cityName" element={<CityDetailPage />} />
 <Route path="/categoriespage" element={<CategoriesPage />} />

 {/* Destination List Page - Shows destinations for a category */}
        <Route path="/category/:category" element={<DestinationList />} />

        {/* Destination Details Page - Shows full details */}
        <Route path="/destination/:id" element={<DestinationDetailsPage />} />


      {/* Optional: fallback route */}
      <Route
        path="*"
        element={<div className="container text-center py-5 text-light">
          <h2>Page Not Found</h2>
        </div>} />
        
    </Routes> 
    
    <Footer/>
    </>
   
  );
}

export default App;