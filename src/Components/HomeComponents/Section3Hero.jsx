
import React, { useEffect, useState } from "react";
import plant from '../../assets/home/plant.png'

const images = [
  "https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-srv-img1.png",
  "https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-srv-img1.3.webp",
  plant,
];

const Section3Hero = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full min-h-screen flex flex-col lg:flex-row overflow-hidden">

      {/* LEFT SMALL SECTION (HIDDEN ON MOBILE) */}
      <div
        className="relative hidden lg:block w-full lg:w-[35%] min-h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-srv-bg1.webp')",
        }}
      >
        <img
          src="https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-srv-img2.png"
          className="absolute w-40 lg:w-70 z-10"
          alt="green1" loading="lazy"
        />
      </div>

      {/* RIGHT BIG SECTION */}
      <div
        className="relative w-full lg:w-[65%] bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://greenola.casethemes.net/wp-content/uploads/2025/03/ab-bg-1.webp')",
        }}
      >
        <div className="w-full px-6 lg:px-16 py-16 grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">

          {/* CONTENT → FIRST ON MOBILE */}
          <div className="relative order-1 lg:order-2 lg:-ml-52">
            <span className="inline-flex items-center gap-2 text-xl font-serif text-yellow-600 mb-2 script-title font-bold" data-aos="fade-down"
          data-aos-duration="1000" data-aos-delay="300">
              ● Where Nature Thrives Naturally ●
            </span>

            <h2 className="text-4xl lg:text-7xl font-semibold text-green-900 leading-tight mb-6"data-aos="fade-right"
          data-aos-duration="1200" data-aos-delay="300">
              Nurturing Assam’s <span className="text-yellow-600 font-bold">Green Heritage </span> 
            </h2>

            <p className="text-gray-600 max-w-2xl mb-8"data-aos="fade-up" data-aos-duration="1000" >
              Assam is blessed with rich greenery, fertile soil, and a deep connection to nature.
                At Greenola, we bring sustainable gardening solutions inspired by Assam’s natural
                beauty, helping homes and spaces grow healthier, greener, and more vibrant.
            </p>

            <button className="bg-yellow-600 hover:bg-green-800 text-white font-medium px-8 py-4 rounded-full transition text-xl " data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="900">
           Start Your Green Journey
            </button>
          </div>

      
          {/* IMAGES → SHOW PROPERLY ON MOBILE */}
            <div className="relative order-2 lg:order-1 flex items-center justify-center h-[360px] lg:h-auto mt-10 lg:mt-0">
            {images.map((img, index) => (
                <img  key={index} src={img}   alt="green2"  loading="lazy"
                className={`absolute w-[260px] lg:w-[620px] h-auto transition-all duration-700 ease-in-out
                    left-1/2 -translate-x-1/2 lg:-left-80 lg:translate-x-0
                    ${  active === index     ? "opacity-100 scale-100 z-20"   : "opacity-0 scale-75 z-10" }`}   />
            ))}

            {/* 🔥 IMAGE BOTTOM CARD (ADDED ONLY) */}
            <div className="absolute -bottom-88 left-1/2 -translate-x-1/2 lg:-left-4 bg-white rounded-full shadow-lg px-8 py-6 flex items-center gap-4 z-30">
                <div className="w-12 h-12 rounded-full bg-lime-500 flex items-center justify-center text-white text-2xl font-bold">
                ↑
                </div>
                <div className="text-xl text-lime-900 font-medium leading-tight">
                Growing a Greener Assam <br />
                <span className="font-semibold">Planting Roots for a Sustainable Future</span>
                </div>
            </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Section3Hero;
