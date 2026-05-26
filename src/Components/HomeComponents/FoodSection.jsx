import React from "react";
import rice from '../../assets/icons/Rice.webp'
import khar from '../../assets/icons/khar.webp'
import tenga from '../../assets/icons/tenga.webp'
import pitika from '../../assets/icons/pitika.webp'

const foods = [
  {
    img:rice,
    title: "Assamese Rice (Bhaat)",
    description:
      "The daily staple of Assam, served with curries and pitika for a complete traditional meal.",
    highlight: true,
  },
  {
    img:pitika,
    title: "Pitika",
    description:
      "Mashed vegetables mixed with mustard oil, herbs, and chilies for authentic flavor.",
  },
  {
    img: tenga,
    title: "Tenga",
    description:
      "A light and tangy fish curry prepared with tomatoes or lemon, perfect with rice.",
  },
  { img: khar, 
    title: "Khar", 
    description: "A unique Assamese alkaline-based curry made from raw papaya or pulses, full of earthy flavors.", },
];

const FoodSection = () => {
  return (
    <section className=" bg-white">
          <img  src="	https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-img1-543x742.webp" className="absolute w-40 lg:w-96 z-10 right-0 hidden lg:block" alt="greenola" loading="lazy" />
      <div className=" px-6 pb-20 text-center">
        
        {/* Badge */}
        <span className="inline-block mb-4 px-4 text-2xl font-serif text-yellow-600 script-title font-bold pt-20 " data-aos="fade-down"
              data-aos-duration="1000"
              data-aos-delay="900">
          We Love Assamese Food
        </span>

        {/* Heading */}
        <h2 className="text-4xl font-bold text-green-900 mb-4 px-2" data-aos="fade-right"
              data-aos-duration="1000"
              data-aos-delay="900">
          We Celebrate Traditional Flavors
        </h2>

        {/* Description */}
        <p className="text-gray-600 max-w-7xl mx-auto mb-16 px-2" data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="900">
            Discover the richness of Assamese cuisine rooted in simplicity, culture,  and natural ingredients. From everyday home-style meals to time-honored
            traditional recipes, each dish reflects the deep connection between food,  nature, and heritage. Experience flavors that are wholesome, balanced,
            and passed down through generations.
        </p>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 
          px-4 sm:px-6 lg:px-10">
       {foods.map((food, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay={index * 400}   // 👈 important line
            className="group relative 
            p-6 sm:p-8 lg:p-12
            text-gray-700 transition-all duration-300 
            hover:bg-green-800 hover:text-white"
          >


              {/* Icon */}
              <img
                src={food.img}
                alt={food.title}
                className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 
                mx-auto mb-4 sm:mb-5 lg:mb-6 
                transition-all duration-300 group-hover:invert"
              />

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-semibold text-center mb-3 sm:mb-4">
                {food.title}
              </h3>

              {/* Description */}
              <p className="text-center text-sm leading-snug sm:leading-relaxed">
                {food.description}
              </p>

              {/* PLUS ICON */}
              <div
                className="absolute -bottom-8 left-1/2 
                -translate-x-1/2 translate-y-8 
                opacity-0 transition-all duration-500 ease-out 
                group-hover:opacity-100 group-hover:translate-y-1"
              >
                <div
                  className="w-14 h-14 lg:w-16 lg:h-16
                  rounded-full bg-lime-100 flex items-center justify-center 
                  transition-all duration-500 group-hover:rotate-180"
                >
                  <span className="text-4xl lg:text-5xl font-bold text-green-800">+</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FoodSection;
