
import { useState } from "react";
import  leaf1 from '../../assets/icons/leaf1.webp'
import leaf4 from '../../assets/icons/leaf4.webp'
import leaf5 from '../../assets/icons/leaf5.webp'
const services = {
  agriculture: {
    title: "Agriculture Services",
    desc:
      "Assam’s agriculture services support sustainable farming, tea plantations, and modern techniques to improve farmer productivity across the state.",
    points: [
      "Organic Farming Support",
      "Tea Plantation Services",
      "Soil Testing & Analysis",
      "Irrigation Assistance",
      "Farmer Training Programs",
    ],
    image:
      "https://www.thebillionpress.org/sites/default/files/styles/articlemain/public/article-images/worker-3853779_1920.jpg",
  },
  tourism: {
    title: "Tourism Services",
    desc:
      "Tourism services in Assam promote eco-tourism, wildlife exploration, and rich cultural heritage experiences.",
    points: [
      "Kaziranga Safari",
      "River Cruise Tourism",
      "Cultural Tour Packages",
      "Eco Tourism",
      "Local Guide Services",
    ],
    image:
      "https://sandpebblestours.com/wp-content/uploads/2018/11/assam-1.jpg",
  },
  education: {
    title: "Education Services",
    desc:
      "Education services aim to strengthen learning infrastructure and provide quality education opportunities throughout Assam.",
    points: [
      "School Education",
      "Higher Education",
      "Skill Development",
      "Digital Learning",
      "Scholarship Programs",
    ],
    image:
      "https://content.jdmagicbox.com/v2/comp/guwahati/z6/9999px361.x361.240502130032.u2z6/catalogue/assam-down-town-university-panikhaiti-guwahati-colleges-i1w13nk1so.jpg",
  },
  healthcare: {
    title: "Healthcare Services",
    desc:
      "Healthcare services focus on improving medical access, rural healthcare, and public health awareness.",
    points: [
      "Primary Health Centers",
      "Telemedicine",
      "Emergency Services",
      "Maternal Care",
      "Health Awareness Programs",
    ],
    image:
      // "https://www.myhospitalnow.com/blog/wp-content/uploads/2025/04/image-30.png",
      "https://i.ytimg.com/vi/v0WFGGwogbY/maxresdefault.jpg",

  },
  infrastructure: {
    title: "Infrastructure Services",
    desc:
      "Infrastructure development improves roads, bridges, housing, and urban-rural connectivity across Assam.",
    points: [
      "Road Construction",
      "Bridge Development",
      "Smart City Projects",
      "Rural Housing",
      "Water Supply Systems",
    ],
    image:
      "https://i.ytimg.com/vi/9G0x385OF38/hq720.jpg",
  },
};

export default function TabSection() {
  const [activeTab, setActiveTab] = useState("agriculture");
  const data = services[activeTab];

   return (
    <section className="relative">
      <img src={leaf1} alt="leaf12" className="hidden md:block h-52 -top-1 absolute" loading="lazy" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 ">

        {/* Heading */}
        <div className="text-center my-12">
          <span 
            data-aos="fade-down"
            data-aos-duration="1000"
            data-aos-delay="200"
            className="text-3xl font-serif text-yellow-600 mb-2 script-title font-bold"
          >
            Assam Services
          </span>

          <h2 
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-delay="400"
            className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-green-900"
          >
            Services in Assam
          </h2>

          <p
            data-aos="fade-right"
          
            className="mt-4 max-w-4xl mx-auto text-sm sm:text-base text-gray-500"
          >
            Chief Minister–led initiatives in Assam focus on delivering efficient
            public services that promote welfare, development, and a better future
            for every citizen.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center -mb-6 z-20 relative">
          <div className="flex flex-wrap justify-center gap-2 border border-dashed border-green-400 rounded-full p-2 bg-white">
            {Object.keys(services).map((tab, idx) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay={idx * 100} // stagger tabs
                className={`px-4 sm:px-6 py-1 rounded-full text-xl sm:text-lg font-bold transition-all
                  ${activeTab === tab
                    ? "bg-lime-400 shadow border border-dashed border-green-800 text-black"
                    : "text-gray-700 hover:bg-lime-400 hover:border-dashed hover:border-green-800 text-black"
                  }`}
              >
                {services[tab].title.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Content Box */}
        <div className="relative rounded-3xl overflow-hidden py-20 px-5">
          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://greenola.casethemes.net/wp-content/uploads/2025/02/inner-bg-page-title.webp')",
            }}
          />
          <div className="absolute inset-0 bg-green-900/90" />

          {/* Content */}
          <div className="relative p-6 sm:p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center text-white">

            {/* Left */}
            <div>
              <h3 
                data-aos="fade-right"
                data-aos-duration="1000"
                data-aos-delay="200"
                className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-yellow-600"
              >
                {data.title}
              </h3>

              <p
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay="400"
                className="text-sm sm:text-base text-green-100 mb-6"
              >
                {data.desc}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {data.points.map((item, index) => (
                  <li 
                    key={index} 
                    data-aos="fade-up"
                    data-aos-duration="1000"
                    data-aos-delay={500 + index * 100} // stagger list items
                    className="flex items-center gap-2 text-sm sm:text-base"
                  >
                    <span className="w-6 h-6 flex items-center justify-center rounded-full bg-green-700 text-white text-base">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                data-aos="zoom-in"
                data-aos-duration="800"
                data-aos-delay="900"
                className="px-6 py-3 bg-green-500 hover:bg-green-600 transition rounded-full text-sm sm:text-base font-semibold"
              >
                Get Service
              </button>
            </div>

            {/* Right Image */}
            <div className="flex justify-center md:justify-end">
              <img
                data-aos="zoom-in"
                data-aos-duration="1000"
                data-aos-delay="500"
                src={data.image}
                alt={data.title} loading="lazy"
                className="w-full rounded-2xl object-cover shadow-xl transition-all duration-500 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Leaves */}
      <img src={leaf4} alt="leaf1" className="hidden md:block absolute -bottom-10 right-0" loading="lazy" />
      <img src={leaf5} alt="leaf2" className="hidden md:block absolute -bottom-10" loading="lazy" />
    </section>
  );
}