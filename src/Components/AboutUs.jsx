import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Breadcrumb from "../Components/Breadcrumb";
import aboutassam from "../assets/banner/aboutus.webp";
import grass4 from '../assets/about/grass-4.png'
const AboutUs = () => {
  const aboutMenu = [
    {
      title: "About Assam",
      links: [
        { label: "State Anthem", slug: "state-anthem" },
        { label: "State Symbols", slug: "state-symbols" },
        { label: "Assam History", slug: "assam-history" },
        { label: "Culture of Assam", slug: "culture-of-assam" },
        { label: "Assam Tourism", slug: "assam-tourism" },
        { label: "How to Reach", slug: "how-to-reach" },
        { label: "Contact Us", slug: "contact-us" },
      ],
    },
    {
      title: "Our Profile",
      links: [
        { label: "Assam at a Glance", slug: "assam-at-a-glance" },
        { label: "Assam Assembly", slug: "assembly" },
        { label: "Districts", slug: "districts" },
        { label: "Environment", slug: "environment" },
        { label: "Biodiversity", slug: "biodiversity" },
        { label: "National Parks", slug: "national-parks" },
        { label: "Wildlife Sanctuaries", slug: "wildlife-sanctuaries" },
      ],
    },
    {
      title: "Destinations",
      links: [
        { label: "Fair & Festivals", slug: "festivals" },
        { label: "Islands", slug: "islands" },
        { label: "Museums and Galleries", slug: "museums" },
        { label: "River Cruises", slug: "river-cruises" },
        { label: "Science & Astronomy", slug: "science-astronomy" },
        { label: "Temples", slug: "temples" },
      ],
    },
  ];

  const [active, setActive] = useState("about-assam");
    const { slug } = useParams();

  return (
    <div>
      <section
              className="relative w-full h-[700px] bg-cover bg-center text-white flex items-center"
              style={{ backgroundImage: `url(${aboutassam})` }}
            >
              <div className="absolute top-0 left-0 h-full max-w-2xl w-full bg-gradient-to-r from-black/80 to-transparent" />
      
              <div className="px-10 space-y-6 z-10">
                <span className="font-serif text-yellow-400 mb-2 script-title font-bold text-3xl">
                 About Assam
                </span>
      
                <h1 className="text-4xl md:text-5xl font-bold mb-6 mt-4">
                  Assam The Gateway
                  <span className="block mt-4">
                    to <span className="text-yellow-400">Northeast India</span>
                  </span>
                </h1>
              </div>
      
              <img
                src={grass4}
                alt="grass bottom"
                className="absolute bottom-0 left-0 w-full object-cover pointer-events-none"
              />
            </section>
            
                <Breadcrumb
              items={[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about-us" },
               slug && { label: page.title, path: `/about-us/${slug}` }
              ].filter(Boolean)}
            />
      
     

      <section className="max-w-7xl mx-auto px-4 py-12">
  <div className="flex flex-col md:flex-row md:gap-8 lg:gap-12">
    
    {/* LEFT MENU - 65% width */}
    <aside className="w-full md:w-[65%] mb-8 md:mb-0">
      <h2 className="font-semibold text-2xl mb-1 text-sky-900">
        About Us Menu List
      </h2>
      <div className="h-[2px] bg-sky-400 mb-4"></div>

      {aboutMenu.map((section, i) => (
        <div key={i} className="mb-6">
          <h3 className="font-bold text-orange-500 mb-2 text-lg md:text-xl">
            {section.title}
          </h3>

          <ul>
            {section.links.map((item) => (
              <li key={item.slug} className="border-b border-gray-200 text-base">
                <Link
                  to={`/about-us/${item.slug}`}
                  className={`w-full block py-2 px-2 transition ${
                    active === item.slug ? "text-orange-500 font-semibold" : "hover:text-orange-500"
                  }`}
                  onClick={() => setActive(item.slug)}
                >
                  › {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>

    {/* RIGHT CONTENT - 35% width */}
    <section className="w-full md:w-[35%]">
      <h2 className="text-xl md:text-2xl font-semibold mb-1 text-sky-900">
        About Assam
      </h2>
      <div className="h-[2px] bg-sky-400 w-full mb-4"></div>

      <img
        src="https://hblimg.mmtcdn.com/content/hubble/img/guwahati/mmt/activities/m_activities_guwahati_kamakhya_temple_l_439_652.jpg"
        alt="Kamakhya Temple"
        className="w-full rounded mb-4"
      />

      <p className="text-sm md:text-base leading-6 text-gray-700 mb-4">
        Assam is located in the north-eastern region of India and stands as the most populous state in the Northeast, while ranking second in terms of geographical area. The state spans approximately 78,438 square kilometres and occupies a strategically important position in the region.
      </p>
      <p className="text-sm md:text-base leading-6 text-gray-700 mb-4">
        Assam shares its northern boundary with Bhutan and Arunachal Pradesh. To the east, it is bordered by Nagaland, Arunachal Pradesh, and Manipur, while Meghalaya, Tripura, Mizoram, and Bangladesh lie to the south. The western boundary of the state adjoins West Bengal, making Assam a vital gateway to the rest of Northeast India.
      </p>
      <p className="text-sm md:text-base leading-6 text-gray-700">
        From a geographical perspective, Assam is unique as it encompasses three major physiographic divisions of India. These include the Eastern Himalayan Hills, the fertile Brahmaputra Valley, and parts of the Deccan Plateau, notably the Karbi Anglong region. This diverse terrain contributes significantly to the state’s rich natural environment, biodiversity, and cultural heritage.
      </p>
    </section>

  </div>
</section>

    </div>
 
  );
};

export default AboutUs;