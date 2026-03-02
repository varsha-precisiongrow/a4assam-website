import React from "react";
import rhino from '../../assets/home/rhinoceros.webp'

const features = [
  {
    title: "Unmatched Biodiversity & Wildlife",
    desc: "Assam is home to two-thirds of the world’s one-horned rhinos, along with tigers, elephants, wild water buffalo, and rare species like the Hoolock Gibbon found in Kaziranga and other sanctuaries.",
    color: "border-green-900",
    iconBg: "bg-green-900",
  },
  {
    title: "Vibrant Composite Culture",
    desc: "Known as Mini India, Assam reflects a rich blend of Mongoloid, Indo-Iranian, and Aryan cultures, with tribes like Bodo and Miri creating a unique cultural harmony.",
    color: "border-green-700",
    iconBg: "bg-green-700",
  },
  {
    title: "Breathtaking Landscapes & Tea Gardens",
    desc: "From the mighty Brahmaputra River to lush tea gardens and scenic hills, Assam offers stunning natural beauty that attracts nature lovers and photographers alike.",
    color: "border-green-400",
    iconBg: "bg-green-400",
  },
];


const WhyChooseAssam = () => {
  return (
    <section className="pb-20 bg-[url('https://greenola.casethemes.net/wp-content/uploads/2025/03/ab-bg-1.webp')] bg-cover bg-center relative overflow-hidden">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-16">
          <span 
            className="inline-flex font-serif text-yellow-600 mb-2 font-bold text-3xl script-title"
            data-aos="fade-down"
            data-aos-duration="1000"
          >
            Why Choose Us
          </span>

          <h2 
            className="text-3xl md:text-4xl font-serif text-green-900 mb-4 font-semibold"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            Why <span className="text-yellow-600">Assam</span> is considered the{" "}
            <span className="text-yellow-600">best</span>
          </h2>

          <p 
            className="max-w-4xl mx-auto text-gray-600 text-sm md:text-base"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400"
          >
            Discover Assam’s unmatched wildlife, rich culture, and breathtaking
            landscapes that together create an unforgettable experience in
            Northeast India.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-8xl mx-auto">

          {/* Left Cards */}
          <div className="space-y-8 relative px-2">
            {features.map((item, index) => (
              <div
                key={index} 
                className={`bg-white rounded-2xl shadow-lg p-6 border-r-6 ${item.color}
                  ${index === 0 ? "lg:translate-x-32" : ""}
                  ${index === 2 ? "lg:translate-x-32" : ""}
                `}
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={index * 600}
              >
                <div className="flex items-start gap-6">
                  <div
                    className={`w-14 h-14 flex items-center justify-center rounded-full text-white text-xl ${item.iconBg}`}
                    data-aos="zoom-in"
                    data-aos-duration="1000"
                    data-aos-delay={index * 200 + 100}
                  >
                    🌿
                  </div>

                  <div>
                    <h3
                      className="text-lg font-semibold text-green-900 mb-2"
                      data-aos="fade-up"
                      data-aos-duration="1000"
                      data-aos-delay={index * 200 + 200}
                    >
                      {item.title}
                    </h3>
                    <span
                      className="text-lg text-gray-600 leading-relaxed"
                      data-aos="fade-up"
                      data-aos-duration="1000"
                      data-aos-delay={index * 200 + 300}
                    >
                      {item.desc}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src={rhino} loading="lazy"
                alt="rhinocers"
                className="absolute w-70 h-auto object-cover -bottom-28 transition-transform duration-500 hover:scale-105 z-20"
                data-aos="fade-left"
                data-aos-duration="1000"
              />
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgahRdTgD1cgP1fbNjOEQXB3ANcBX3iFX8Bw&s"
                alt="Why Choose Assam" loading="lazy"
                className="w-96 lg:w-[500px] h-auto object-cover rounded-tr-[60px] rounded-bl-[60px] border-[5px] border-green-800 overflow-hidden shadow-2xl"
                data-aos="zoom-in"
                data-aos-duration="1000"
                data-aos-delay="200"
              />
              <img
                src="https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-author1.webp"
                alt="Why Choose Assam" loading="lazy"
                className="absolute w-52 transition-transform duration-500 hover:scale-105 -bottom-16 -right-4"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="400"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseAssam;