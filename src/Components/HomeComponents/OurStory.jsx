
import React from "react";
import beautyassam from "../../assets/home/beauty-assam2.webp";

const OurStory = () => {
  return (
    <section className="w-full bg-white py-16">
      <div className="w-[90%] mx-auto px-4 flex flex-col lg:flex-row items-center gap-12">

        {/* Left Content */}
        <div className="w-full lg:w-[40%] text-center lg:text-left">

          <p
            data-aos="fade-down"
            data-aos-duration="800"
            className="text-xl font-serif text-yellow-600 mb-2 script-title font-bold"
          >
            Our Story
          </p>

          <h2
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="1000"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 leading-tight"
          >
            Assam The Land of Natural{" "}
            <span className="text-yellow-600">Beauty and Culture</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="400"
            data-aos-duration="1000"
            className="text-gray-900 mb-6"
          >
            Assam is a state in the northeastern region of India. It is bounded by
            Arunachal Pradesh in the north, Nagaland and Manipur in the east,
            Meghalaya, Tripura and Mizoram in the south, and West Bengal in the west
            via the Siliguri Corridor.
          </p>

          <p
            data-aos="fade-up"
            data-aos-delay="600"
            data-aos-duration="1000"
            className="text-lg sm:text-xl text-black mb-6"
          >
            Guwahati is the largest city and the major commercial hub, while Dispur
            serves as the state capital.
          </p>

          <button
            data-aos="zoom-in"
            data-aos-delay="800"
            data-aos-duration="800"
            className="bg-yellow-600 text-white px-6 py-2 rounded-full shadow-md hover:bg-yellow-500 transition"
          >
            Our Story
          </button>
        </div>

        {/* Right Image */}
        <div
          data-aos="zoom-in"
          data-aos-duration="1200"
          data-aos-delay="300"
          className="w-full lg:w-[60%] flex justify-center"
        >
          <img
            src={beautyassam}
            alt="beautyassam" loading="lazy"
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>

      </div>
    </section>
  );
};

export default OurStory;
