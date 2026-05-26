
import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import grass from '../assets/about/grass-4.png'
import slide1 from '../assets/banner/slide1.webp'
import assembly from '../assets/banner/assembly-building1.webp'
import slide3 from '../assets/banner/slide3.webp'
import slide4 from '../assets/banner/slide4.webp'

const slides = [
  {
    subtitle: "Hero of Assam",
    title: "Assam  Land of",
    highlight: " Culture & Progress",
    desc: "Explore the heritage, governance, and achievements of Assam, the gateway to Northeast India.",
    btn: "Know More About Assam",
    image: slide1,
  },
  {
    subtitle: "Governance & Administration",
    title: "Governance with ",
    highlight: "Transparency",
    desc: "Discover Assam’s administration, districts, and government initiatives driving development and welfare.",
    btn: "Learn About Assam Government",
    image: assembly,
  },
  {
    subtitle: "Economy & Industry",
    title: "Tea, Silk & Sustainable ",
    highlight: "Growth",
    desc: "From Bihu festivals to historic temples, Assam’s culture is as vibrant as its landscape.",
    btn: "Discover Assam’s Culture",
    image: slide3,
  },
  {
    subtitle: "Culture & Heritage",
    title: "Celebrating Assam’s",
    highlight: "Heritage",
    desc: "From Bihu festivals to historic temples, Assam’s culture is as vibrant as its landscape",
    btn: "Discover Assam’s Culture",
    image: slide4,
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  // Initialize AOS once
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: false,
    });
  }, []);

  // Refresh when slide changes
  useEffect(() => {
    AOS.refresh();
  }, [active]);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[85vh] overflow-hidden hidden md:block">
      {slides.map((slide, index) => {
        const isImageOnly = index === 1;

        return (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              active === index ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={slide.image}
              alt="carousel"
              loading="lazy"
              className="w-full h-full object-cover"
            />

            {!isImageOnly && (
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b3d2c]/100 via-[#0b3d2c]/40 to-transparent z-30"></div>
            )}

            {!isImageOnly && active === index && (
              <div
                key={active}   // 👈 important for re-trigger animation
                className="absolute inset-0 flex items-center px-6 lg:px-52 z-40"
              >
                <div className="max-w-3xl text-white space-y-5">

                  {/* Subtitle */}
                  <span
                    data-aos="fade-down"
                    data-aos-duration="800"
                    className="inline-block px-4 py-1 text-yellow-500 font-semibold text-3xl script-title"
                  >
                    {slide.subtitle}
                  </span>

                  {/* Title */}
                  <h1
                    data-aos="fade-up"
                    data-aos-delay="200"
                    data-aos-duration="1000"
                    className="text-4xl md:text-5xl lg:text-6xl font-bold font-merriweather"
                  >
                    {slide.title}
                    <span className="text-[#fcc206]">{slide.highlight}</span>
                  </h1>

                  {/* Description */}
                  <p
                    data-aos="fade-up"
                    data-aos-delay="400"
                    data-aos-duration="1000"
                    className="text-base md:text-lg lg:text-2xl"
                  >
                    {slide.desc}
                  </p>

                  {/* Button */}
                  <button
                    data-aos="zoom-in"
                    data-aos-delay="600"
                    data-aos-duration="800"
                    className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-lime-800 transition text-lg"
                  >
                    {slide.btn}
                  </button>

                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Pagination */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20 hidden lg:flex">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={`w-2 h-6 rounded-full transition-all border border-green-500 ${
              active === idx ? "bg-[#94d96b] scale-125" : "bg-white/40"
            }`}
          />
        ))}
      </div>

      <img src={grass} alt="grass-bottoms" loading="lazy" className="absolute bottom-0 left-0 w-full object-cover pointer-events-none z-50" />
    </section>
  );
}
