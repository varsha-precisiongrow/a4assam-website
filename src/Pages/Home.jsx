import React from 'react'
import assamMap from "../assets/banner/assam_map.webp";
import Carousel from '../Components/Carousel';
import OurStory from '../Components/HomeComponents/OurStory';
import Section3Hero from '../Components/HomeComponents/Section3Hero';
import FoodSection from '../Components/HomeComponents/FoodSection';
import Section4Veg from '../Components/HomeComponents/Section4Veg';
import TabSection from '../Components/HomeComponents/TabSection';
import WhyChooseAssam from '../Components/HomeComponents/WhyChooseAssam';
import AssamPlace from '../Components/HomeComponents/AssamPlace';
import WorkProcess from '../Components/HomeComponents/WorkProcess';
import LatestNews from '../Components/HomeComponents/LatestNews';
import FamousAssamSection from '../Components/HomeComponents/FamousAssamSection';
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>


    <Helmet>
  <title>Explore Assam | Culture, Travel & Wildlife</title>
  <meta name="description" content="Explore Assam’s wildlife, festivals, and heritage. Start your journey now and experience the best of Northeast India!" />
   <link rel="canonical" href="https://a4assam.com/" />
</Helmet>


    <div>
      {/* <Carousel /> */}
         <section className="w-full relative overflow-hidden">
      
      {/* ================= MOBILE VIEW ================= */}
      <div className="block md:hidden bg-[linear-gradient(135deg,#9F67B7_0%,#375CA5_50%,#946A59_100%)]
       px-6 py-10 text-center ">
        
        {/* Assam Map Image */}
        <img
          src={assamMap}
          alt="Assam Map" loading='lazy'
          className="w-full max-w-xl mx-auto mt-6"
        />

        {/* Content */}
        <span className="inline-block px-4 py-1 font-bold text-2xl text-yellow-500  script-title">
          Welcome to Assam
        </span>

        <h1 className="text-2xl font-bold text-white mb-3">
          Assam  Land of <span className="text-lime-400">Culture & Progress</span>
        </h1>

        <p className="text-white text-sm mb-5">
          Discover Assam’s heritage, governance, economy, and development initiatives.
        </p>

        <button className="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold">
          Explore Assam
        </button>
      </div>

      {/* ================= DESKTOP / TABLET VIEW ================= */}
     <Carousel /> 

    </section>

      <OurStory />
      <Section3Hero />
      <FoodSection />
      <Section4Veg />
      <TabSection />
      <FamousAssamSection />
      <WhyChooseAssam />
      <AssamPlace />
      <WorkProcess />
      <LatestNews />
    </div>
    </>
  )
}

export default Home