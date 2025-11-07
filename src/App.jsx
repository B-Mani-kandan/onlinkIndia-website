import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavBar from "./Components/NavBar/NavBar";
import Home from "./Components/Home/Home";
import Footer from "./Components/Footer/Footer";
import ContactUs from "./Components/ContactUs/ContactUs";
import AboutUs from "./Components/AboutUs/AboutUs";
import SeaFreight from "./Components/ServicePages/SeaFreight/SeaFreight";
import AirFreight from "./Components/ServicePages/AirFreight/AirFreight";
import HeavyLift from "./Components/ServicePages/HeavyProject/HeavyLift";
import ScrollToTop from "./ScrollToTop";
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import GridLoader from "react-spinners/GridLoader";
import "./index.css";
import HomeCSR from "./Components/Home/HomeCSR";
import HomeValueServices from "./Components/Home/HomeValueServices";
import IndustriesWeServe from "./Components/Home/IndustriesWeServe";
import HomeGlobalNetwork from "./Components/Home/HomeGlobalNetwork";
import ServiceOverview from "./Components/ServicePages/ServiceOverview";
import HR_CareerGrowth from "./Components/ContactUs/HR_CareerGrowth";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Router>
        <NavBar />
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={<Home onGlobeLoaded={() => setLoading(false)} />}
          />
          <Route path="/Contact-Us" element={<ContactUs />} />
          <Route path="/About-Us" element={<AboutUs />} />
          <Route path="/Csr" element={<HomeCSR />} />
          <Route path="/HR-CarrerGrowth" element={<HR_CareerGrowth />} />
          <Route path="/Services-Overview" element={<ServiceOverview />} />
          <Route path="/Ocean-Freight-Services" element={<SeaFreight />} />
          <Route
            path="/Air-Freight-Services"
            element={<AirFreight onMapLoaded={() => setLoading(false)} />}
          />
          <Route path="/Heavy-Lift-Cargo" element={<HeavyLift />} />
          <Route path="/Value-Added-Services" element={<HomeValueServices />} />
          <Route path="/Industries-We-Serve" element={<IndustriesWeServe />} />
          <Route path="/GlobalNetwork" element={<HomeGlobalNetwork />} />
        </Routes>
        <Footer />

        {loading && (
          <div className="fixed inset-0 flex justify-center items-center bg-white z-[9999] transition-opacity duration-500">
            <GridLoader color="#3d63ea" size={30} />
          </div>
        )}
      </Router>
    </>
  );
}

export default App;
