import React, { useState } from "react";
import { useParams } from "react-router-dom";
import Breadcrumb from "../Components/Breadcrumb";
import AboutData from "../Components/data/AboutData";
import aboutassam from "../assets/banner/aboutus.webp";
import leaf3 from '../assets/icons/leaf3.webp'
import { Helmet } from "react-helmet-async";

export default function About() {
  const { slug } = useParams();
  const pageKey = slug ?? "about-us";
  const page = AboutData[pageKey];

  const [currentImage, setCurrentImage] = useState(0);

  if (!page) {
    return <div className="p-10">Page not found</div>;
  }

  const nextSlide = () => {
    if (page.gallery?.length > 0) {
      setCurrentImage((prev) => (prev + 1) % page.gallery.length);
    }
  };

  const prevSlide = () => {
    if (page.gallery?.length > 0) {
      setCurrentImage(
        (prev) => (prev === 0 ? page.gallery.length - 1 : prev - 1)
      );
    }
  };

  return  (
<>
        <Helmet>
      <title>About Us | Explore Assam with A4Assam</title>
      <meta name="description" content="Learn about Assam’s traditions, festivals, wildlife, and attractions. A4Assam helps you experience the heart of Northeast India!" />
       <link rel="canonical" href="https://a4assam.com/about-us" />
    </Helmet>


    <div className="w-full bg-[url('https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-srv-bg1.webp')] bg-cover bg-center relative">
      <img
        src={leaf3}
        alt="Decorative"
        className="object-cover absolute bottom-0 right-0 hidden md:block h-70"
      
      />

      {/* HERO SECTION */}
      <section
        className="relative w-full h-[700px] bg-cover bg-center text-white flex items-center"
        style={{ backgroundImage: `url(${aboutassam})` }}
        
      >
        <div className="absolute top-0 left-0 h-full max-w-2xl w-full bg-gradient-to-r from-black/80 to-transparent" />

        <div className="px-10 space-y-6 z-10">
          <span
            className="font-serif text-yellow-400 mb-2 script-title font-bold text-3xl"
            data-aos="fade-down"
          >
            {page.title}
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mb-6 mt-4" data-aos="fade-up">
            Assam The Gateway
            <span className="block mt-4">
              to <span className="text-yellow-400">Northeast India</span>
            </span>
          </h1>
        </div>

        <img
          src="https:greenola.casethemes.net/wp-content/uploads/2025/03/grass-4.png"
          alt="grass-bottom"
          className="absolute bottom-0 left-0 w-full object-cover pointer-events-none"
        
        />
      </section>

      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "About Us", path: "/about-us" },
          slug && { label: page.title, path: `/about-us/${slug}` }
        ].filter(Boolean)}
      />

      {/* CONTENT SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-20">

          {/* LEFT SIDE – DYNAMIC CONTENT */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-4 text-blue-900" data-aos="fade-right">
              {page.title}
            </h2>
            <div className="h-1 w-full bg-sky-400 mb-6" data-aos="fade-right" />

            {(slug === "culture-of-assam" ||
              slug === "assam-tourism" ||
              slug === "how-to-reach" ||
              slug === "national-parks" ||
              slug === "festivals" ||
              slug === "islands" ||
              slug === "science-astronomy" ||
              slug === "biodiversity" ||
              slug === "temples") ? (
              page.content.map((block, index) => (
                <div key={index} className="mb-10" data-aos="fade-up" data-aos-delay={index * 100}>
                  {block.heading && (
                    <>
                      <h3 className="text-xl font-semibold mb-2 text-blue-900">
                        {block.heading}
                      </h3>
                      <div className="h-1 w-28 bg-sky-400 mb-4"></div>
                    </>
                  )}

                  {(block.content || block.text) && (
                    <p className="text-gray-700 leading-7 mb-4">
                      {block.content || block.text}
                    </p>
                  )}

                  {block.url && (
                    <a
                      href={block.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-700 font-bold border-b-2 border-sky-400 inline-block mb-4 hover:text-sky-500 text-lg"
                    >
                      {block.heading}
                    </a>
                  )}

                  {block.image && (
                    <img
                      src={block.image}
                      alt={block.imagePrompt || block.heading || "Image"}
                      className="w-[700px] h-full rounded shadow mb-6 object-cover"
                      data-aos="zoom-in"
                    />
                  )}
                </div>
              ))
            ) : (
              <>
                {page.content && (
                  <div className="text-gray-700 leading-7 space-y-4 mb-8" data-aos="fade-up">
                    {page.content.map((para, index) => (
                      <p key={index}>{para}</p>
                    ))}
                  </div>
                )}

                {page.listTitle && page.list && (
                  <div className="mt-6" data-aos="fade-up">
                    <h4 className="font-semibold text-gray-900 mb-4">
                      {page.listTitle}
                    </h4>

                    <div className="space-y-6 text-gray-700">
                      {page.list.map((item, index) => (
                        <div key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                          <p className="font-semibold text-gray-900">{item.name}</p>
                          <p>{item.address}</p>
                          <p>Ph: {item.phone}</p>
                          {item.email && <p>Email: {item.email}</p>}
                          {item.website && <p>Website: {item.website}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {page.gallery?.length > 0 ? (
                  <div className="relative w-full mb-6" data-aos="zoom-in">
                    <img
                      src={page.gallery[currentImage].src}
                      alt={page.gallery[currentImage].alt}
                      className="w-full h-96 rounded mb-4"
                    />
                    <button
                      onClick={prevSlide}
                      className="absolute top-1/2 left-2 bg-black/50 text-white px-3 py-1 rounded -translate-y-1/2"
                    >
                      ‹
                    </button>
                    <button
                      onClick={nextSlide}
                      className="absolute top-1/2 right-2 bg-black/50 text-white px-3 py-1 rounded -translate-y-1/2"
                    >
                      ›
                    </button>
                  </div>
                ) : (
                  page.image && (
                    <img
                      src={page.image}
                      alt={page.title}
                      className="w-[500px] h-[460px] object-cover rounded mb-6"
                      data-aos="zoom-in"
                    />
                  )
                )}
              </>
            )}
          </div>

          {/* RIGHT SIDE – FIXED ABOUT ASSAM */}
          <aside className="md:col-span-1 relative h-screen sticky top-0" >
            <h3 className="text-2xl font-bold mb-3 text-blue-900">About Assam</h3>
            <div className="h-1 w-full bg-sky-400 mb-4"></div>

            <img
              src="https://hblimg.mmtcdn.com/content/hubble/img/guwahati/mmt/activities/m_activities_guwahati_kamakhya_temple_l_439_652.jpg"
              alt="KamakhyaTemple" loading="lazy"
              className="w-full rounded mb-4"
              
            />

            <p className="text-gray-700 text-sm leading-6 mb-2" data-aos="fade-up">
              Assam is located in the north-eastern region of India and stands as the most populous state in the Northeast, while ranking second in terms of geographical area. The state spans approximately 78,438 square kilometres and occupies a strategically important position in the region.
            </p>
            <p className="text-gray-700 text-sm leading-6 mb-2" data-aos="fade-up" data-aos-delay="100">
              Assam shares its northern boundary with Bhutan and Arunachal Pradesh. To the east, it is bordered by Nagaland, Arunachal Pradesh, and Manipur, while Meghalaya, Tripura, Mizoram, and Bangladesh lie to the south. The western boundary of the state adjoins West Bengal, making Assam a vital gateway to the rest of Northeast India.
            </p>
            <p className="text-gray-700 text-sm leading-6 mb-2" data-aos="fade-up" data-aos-delay="200">
              From a geographical perspective, Assam is unique as it encompasses three major physiographic divisions of India. These include the Eastern Himalayan Hills, the fertile Brahmaputra Valley, and parts of the Deccan Plateau, notably the Karbi Anglong region. This diverse terrain contributes significantly to the state’s rich natural environment, biodiversity, and cultural heritage.
            </p>
          </aside>

        </div>
      </section>
    </div>
    </>
  );
}
