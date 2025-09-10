import React from "react";
import AIBanner from "../components/AIBanner";
import ApiTest from "./ApiTest";
import HomeComponent from "../components/HomeComponent";
const Home = () => {
  return (
    <div>
      <AIBanner />
      <HomeComponent />
      {/* <ApiTest /> */}
      {/* <PhoneMockup/> <HeroSection/> */}
    </div>
  );
};

export default Home;
