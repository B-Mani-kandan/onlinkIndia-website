import HomeHeroSection from "./HomeHeroSection";
// import HomeAbout from "./HomeAbout";
// import HomeServices from "./HomeServices";
// import HomeValueServices from "./HomeValueServices";
// import IndustriesWeServe from "./IndustriesWeServe";
// import HomeGlobalNetwork from "./HomeGlobalNetwork";
// import Testimonials from "../Testimonials/Testimonials";

const Home = ({ onGlobeLoaded }) => {
  return (
    <div>
      <HomeHeroSection onGlobeLoaded={onGlobeLoaded} />
      {/* <HomeAbout />
      <HomeServices />
      <HomeValueServices />
      <IndustriesWeServe />
      <HomeGlobalNetwork />
      <Testimonials /> */}
    </div>
  );
};

export default Home;
