import { useState, useEffect, useRef } from "react";

const caseStudies = [
  {
    id: 1,
    category: "Temple",
    title: "Kamakhya temple in Guwahati",
    image: "https://www.esikkimtourism.in/wp-content/uploads/2018/07/Guwahati-Kamakhya-Temple.jpg",
  },
  {
    id: 2,
    category: "Majuli Island",
    title: "A Beautiful Scenery of Majuli Island",
    image: "https://www.esikkimtourism.in/wp-content/uploads/2018/07/Majuli-Assam.jpg",
  },
  {
    id: 3,
    category: "kaziranga National Park",
    title: "Abode of One-Horned Rhinos",
    image: "https://www.esikkimtourism.in/wp-content/uploads/2018/07/Kaziranga-National-Park-Assam.jpg",
  },
  {
    id: 4,
    category: " Dibrugarh",
    title: "Jagannath Temple of Dibrugarh",
    image: "https://www.esikkimtourism.in/wp-content/uploads/2018/07/Dibrugarh-Assam.jpg",
  },
  {
    id: 5,
    category: "Sivasagar",
    title: "Historical Capital of Assam",
    image: "https://www.esikkimtourism.in/wp-content/uploads/2018/07/Sivasagar-Assam.jpg",
  },
  {
    id: 6,
    category: "National Park",
    title: "Manas Wildlife Sanctuary",
    image: "https://api.theindia.co.in/storage/image/places/banner_Manas-National-Park-22_62.jpg",
  },
  {
    id: 7,
    category: "Golaghat",
    title: "The Negheriting Shiva Doul (temple) near Dergaon",
    image: "https://www.esikkimtourism.in/wp-content/uploads/2018/07/Golaghat-Assam.jpg",
  },
  {
    id: 8,
    category: "Mayong",
    title: "The Land of Black Magic",
    image: "https://www.esikkimtourism.in/wp-content/uploads/2018/07/Assam-Mayong.jpg",
  },
  {
    id: 9,
    category: "Haflong",
    title: "Cruise through the River Brahmaputra",
    image: "https://d1xx0c244jch9c.cloudfront.net/wp-content/uploads/2025/04/Untitled-design-29.jpg",
  
  },
  {
    id: 10,
    category: "River",
    title: " Brahmaputra River",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFoV2OAyeFJh-EeDxvput12w6ZWdHIgUMmVA&s",
  },
];


function AssamPlace() {
  const [visible, setVisible] = useState(4);
  const [index, setIndex] = useState(visible);
  const [animate, setAnimate] = useState(true);
  const sliderRef = useRef(null);

  const slides = [
    ...caseStudies.slice(-visible),
    ...caseStudies,
    ...caseStudies.slice(0, visible),
  ];

  /* RESPONSIVE */
  useEffect(() => {
    const resize = () => {
      if (window.innerWidth < 768) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  /* AUTOPLAY */
  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 3500);
    return () => clearInterval(timer);
  }, [index, visible]);

  /* LOOP FIX */
  useEffect(() => {
    if (index === slides.length - visible) {
      setTimeout(() => {
        setAnimate(false);
        setIndex(visible);
      }, 700);
    }

    if (index === 0) {
      setTimeout(() => {
        setAnimate(false);
        setIndex(slides.length - visible * 2);
      }, 700);
    }
  }, [index, slides.length, visible]);

  useEffect(() => {
    if (!animate) {
      requestAnimationFrame(() => setAnimate(true));
    }
  }, [animate]);

  const next = () => setIndex((prev) => prev + 1);
  const prev = () => setIndex((prev) => prev - 1);

  return (
    <section className="relative w-full py-10 overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 flex">
        <div className="w-full lg:w-[80%] bg-[url('https://greenola.casethemes.net/wp-content/uploads/2025/04/home2-bg-leaf-2.webp')] bg-cover bg-center">
          <div className="w-full h-full bg-[#EEF8E6]/95">
            <span className="z-20 hidden lg:block">
             <img src="	https://greenola.casethemes.net/wp-content/uploads/2025/04/sv-svg13.svg" alt="leaf" className="left-48 absolute w-40 " loading="lazy"/>
             <img src="	https://greenola.casethemes.net/wp-content/uploads/2025/04/sv-svg11.svg" alt="leaf2" className="w-52 -top-4 absolute" loading="lazy"/>
            </span>
             <img src="	https://greenola.casethemes.net/wp-content/uploads/2025/04/sv-svg11.svg" alt="leaf3" className="w-36 top-56 absolute z-20 hidden lg:block" loading="lazy"/>
          </div>
        </div>
        <div className="hidden lg:block w-[20%] bg-[url('https://greenola.casethemes.net/wp-content/uploads/2025/04/home2-bg-leaf-1.webp')] bg-cover bg-center bg-green-900"></div>
      </div>
    
      {/* CONTENT */}
      <div className="relative z-10 px-6 lg:pl-80 py-10 ">
       
        {/* HEADER */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <span className="inline-block font-serif text-yellow-600 mb-2 script-title font-bold text-3xl"   data-aos="fade-down"  data-aos-duration="1000">
              Place Of Assam
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-green-900 font-bold"   data-aos="fade-up"    data-aos-duration="1000" data-aos-delay="200">
              Best Places of <span className="text-yellow-600">Assames</span>
            </h2>
          </div>

          {/* ARROWS */}
          <div  className="flex gap-3 static lg:absolute  lg:-translate-x-1/2 lg:right-[20%] ">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-green-700 hover:bg-green-700 hover:text-white transition text-4xl pb-2"
            >
              ‹
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-green-700 hover:bg-green-700 hover:text-white transition text-4xl pb-2"
            >
              ›
            </button>
          </div>
        </div>

        {/* SLIDER */}
        <div className="overflow-hidden w-full">
          <div  ref={sliderRef} className={`flex ${animate ? "transition-transform duration-700 ease-in-out" : ""   }`}
            style={{ transform: `translateX(-${index * (100 / visible)}%)`, }}
          >
            {slides.map((item, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-3"
                style={{ width: `${100 / visible}%` }}
              >
                <div
                  className="group relative h-[380px] rounded-xl rounded-bl-0 overflow-hidden bg-cover bg-center"
                  style={{ backgroundImage: `url(${item.image})` }}
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition"></div>

                  <div className="absolute bottom-0 left-0 right-36 bg-[#EEF8E6] rounded-tr-2xl py-8 group-hover:bg-green-700 transition px-5">
                    <span className="inline-block font-serif text-yellow-600 mb-2 font-bold text-3xl script-title group-hover:text-white">
                      {item.category}
                    </span>
                    <h3 className="text-green-900 font-bold text-xl group-hover:text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AssamPlace;