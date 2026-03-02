import React, { useEffect, useState } from "react";
import Pagination from "../Pagination";
import rice from '../../assets/home/assam_rice.webp';
import fruit from '../../assets/home/mixed_fruit.webp'
import vegetable from '../../assets/home/vegetable.webp'
import imgleaf from '../../assets/home/tea_leaf.webp'
const slides = [
  {
    title: "Famous Fruits of Assam",
    desc: "Assam is known for its juicy oranges, pineapples, bananas, and jackfruit.The fertile soil and humid climate help fruits grow naturally with rich taste.Seasonal fruits play an important role in the local diet and economy.",
    img: fruit,
  },
  {
    title: "Famous Vegetables of Assam",
    desc: "Assamese cuisine uses fresh vegetables like bamboo shoot, bottle gourd, and brinjal.Leafy greens and wild vegetables are commonly grown in home gardens.These vegetables are valued for their nutrition and traditional flavors.",
    img: vegetable,
  },
  {
    title: "Rice & Major Crops",
    desc: "Rice is the staple food of Assam, with popular varieties like Joha rice.The state also grows mustard, pulses, jute, and sugarcane.Agriculture supports a large portion of Assam’s rural population.",
    img: rice,
  },
  {
    title: "World Famous Assam Tea",
    desc: "Assam tea is globally known for its strong flavor and bright color. Tea gardens spread across the Brahmaputra valley create a unique landscape. The tea industry is a major contributor to Assam’s economy and identity.",
    img: imgleaf,
  },
];

const FamousAssamSection = () => {
  const [active, setActive] = useState(0);

  // autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return  (
    <section className="w-full my-8">
      <div className="flex flex-col lg:flex-row items-center">

        {/* LEFT SECTION */}
        <div className="w-full lg:w-[30%] lg:min-h-[80vh] relative p-6 lg:p-12 bg-green-900 text-white shadow-xl overflow-hidden flex flex-col justify-center">

          {/* Decorations */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-lime-400/30 rounded-full"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-lime-400/30 rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-full h-2 bg-lime-400"></div>

          <h2 className="text-4xl sm:text-5xl font-bold mb-6"    data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200">
            Famous in <span className="text-lime-400">Assam</span>
          </h2>

          <ul className="space-y-4 text-lg sm:text-xl">
            <li  data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400">🍍 Famous Fruits of Assam</li>
            <li  data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400">🥬 Traditional Vegetables</li>
            <li  data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400">🌾 Rice & Major Crops</li>
            <li  data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400">🍃 World Famous Assam Tea</li>
          </ul>

          <p className="mt-6 text-sm sm:text-base text-green-100"  data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="600">
            Assam’s agriculture reflects its rich soil, climate, and cultural
            heritage, making it one of India’s most fertile regions.
          </p>
        </div>

        {/* RIGHT SLIDER SECTION */}
        <div className="relative w-full lg:w-[70%] lg:min-h-[80vh] flex items-center justify-center overflow-hidden">

          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"data-aos="fade"
            data-aos-duration="1000"
            style={{
              backgroundImage:
                "url('https://greenola.casethemes.net/wp-content/uploads/2025/04/home5-srv-bg1.webp')",
            }}
          ></div>

          {/* Slide Content */}
          <div className="relative z-20 text-center">
            <div className="p-6 max-w-5xl mx-auto">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-6xl font-semibold text-white mb-4"  data-aos="fade-up"
                data-aos-duration="1000">
                {slides[active].title.split(" ").map((word, idx) => (
                  <span
                    key={idx}
                    className={idx === 1 ? "text-yellow-600 mx-1" : "mx-1"}
                  >
                    {word}
                  </span>
                ))}
              </h3>

              <p className="text-white text-xl sm:text-base"   data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="200">
                {slides[active].desc}
              </p>
            </div>

            <img
              src={slides[active].img}
              alt={slides[active].title}
              className="w-[800px] max-w-full h-auto mx-auto object-contain"   data-aos="zoom-in"
              data-aos-duration="1000"
              data-aos-delay="400"
            />
          </div>

          {/* Pagination */}
          <Pagination
            slidesLength={slides.length}
            active={active}
            setActive={setActive}
          />

          {/* 🌿 LEAF IMAGE – FIXED BOTTOM RIGHT */}
          {/* <img src={imgleaf} alt="Leaf Decoration"  className="scale-x-[-1]  hidden md:block absolute bottom-0 right-0 w-40 lg:w-56 opacity-80 pointer-events-none z-10 " /> */}
        </div>
      </div>
    </section>
  );
};

export default FamousAssamSection;
