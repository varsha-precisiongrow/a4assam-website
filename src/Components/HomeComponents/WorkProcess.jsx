import React from "react";
import floral1 from "../../assets/home/floral1.webp";
import floral2 from "../../assets/home/floral2.webp";
import floral3 from "../../assets/home/floral3.webp";
import floral4 from "../../assets/home/floral4.webp";

const steps = [
  {
    id: 1,
    title: "Understanding Local Needs",
    desc: "We understand Assam’s local culture, regional needs, and ground realities to align our work with community priorities.",
    img: "https://media.assettype.com/sentinelassam-english%2F2025-03-25%2Friizz1p5%2FBihu-1.jpg?w=480&dpr=2&auto=format%2Ccompress&fit=max&q=85",
    floral: floral1,
  },
  {
    id: 2,
    title: "Research, Assessment & Planning",
    desc: "We conduct research and on-ground assessments to identify needs and create well-planned, region-specific solutions.",
    img: "https://i0.wp.com/www.socialnews.xyz/wp-content/uploads/2025/02/03/202502033318184.jpg?w=777&crop=0,10,777px,437px",
    floral: floral2,
  },
  {
    id: 3,
    title: "Execution & Collaboration",
    desc: "We implement projects in collaboration with local partners, ensuring transparency, efficiency, and timely delivery.",
    img: "https://www.procore.com/library/wp-content/uploads/2025/05/construction-partnerships-768x433.jpg",
    floral: floral3,
  },
  {
    id: 4,
    title: "Monitoring, Impact & Sustainability",
    desc: "We track progress, measure impact, and refine our approach to ensure sustainable, long-term development in Assam.",
    img: "https://media.assettype.com/sentinelassam-english/2025-08-30/n8yaa4dt/68b19077f2a63-assam-293514773-16x9.avif?w=1200&h=675&auto=format%2Ccompress&fit=max&enlarge=true",
    floral: floral4,
  },
];

export default function ProcessSteps() {
  return (
    <section className="relative py-20">
      
      <div className="container mx-auto px-6">

         <h5 className=" text-3xl font-serif text-yellow-600 script-title font-bold text-center"  data-aos="fade-down">Our Work Process</h5>
          {/* MAIN HEADING */}
          <h3  className="text-center mb-5 font-bold text-green-900 leading-tight text-xl  sm:text-2xl  md:text-3xl  lg:text-4xl  xl:text-5xl  px-2 "   data-aos="fade-up"
          data-aos-delay="100"  >
            A <span className="text-yellow-600">Thoughtful</span> Work Process <span className="text-yellow-600">Rooted</span> in Assam
          </h3>

            <p className="mb-10 text-gray-600 leading-relaxed text-sm  sm:text-base  md:text-lg  text-center max-w-7xl mx-auto"data-aos="fade-up"
          data-aos-delay="200">
              Our work process is deeply connected to Assam’s culture, people, and regional    needs. By understanding local realities and collaborating with communities,
              we deliver practical, inclusive, and sustainable solutions for long-term    development across the state.  </p>

              <div className="absolute bottom-66 left-0 right-0 h-[2px] bg-green-800 w-[70%] mx-auto" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">
          
           
          {steps.map((step,index ) => (
            
            <div
              key={step.id}
              className="relative flex flex-col items-center text-center group" data-aos="fade-up"
              data-aos-delay={index * 200 + 400}
            >
                 
              {/* IMAGE WRAPPER */}
              <div className="relative w-[260px] h-[260px] flex items-center justify-center">
                  
                {/* FLORAL IMAGE */}
                <div className="absolute inset-0 pointer-events-none">

                  {/* FADED FLORAL (DEFAULT) */}
                  <img
                    src={step.floral} loading="lazy"
                    alt="floral decoration"
                    className="
                      absolute inset-0
                      w-full h-full
                      object-contain
                      opacity-25
                      transition-opacity
                      duration-500
                      group-hover:opacity-0
                    "
                  />

                  {/* FULL COLOR FLORAL (HOVER) */}
                  <img 
                    src={step.floral}
                    alt="floral decoration" loading="lazy"
                    className="
                      absolute inset-0
                      w-full h-full
                      object-contain
                      opacity-0
                      scale-90
                      group-hover:opacity-100
                      group-hover:scale-100
                      transition-all
                      duration-700
                      ease-out
                    "
                  />
                </div>

                {/* MAIN IMAGE */}
                <img
                  src={step.img} loading="lazy"
                  alt={step.title}
                  className="
                    w-[180px] h-[180px]
                    rounded-full
                    object-cover
                    border-[6px] border-[#d7ead3]
                    relative z-10
                  "           data-aos="zoom-in"
                  data-aos-delay={index * 200 + 700}
                />

                {/* STEP NUMBER */}
                <div className="absolute -bottom-9  w-12 h-12 rounded-full  bg-[#1f5d2b] text-white flex items-center justify-center font-semibold z-20 "  data-aos="fade-up"
                  data-aos-delay={index * 200 + 800}>
                  {step.id}
                </div>
              </div>

              {/* TITLE */}
              <h3 className="mt-10 text-[#1f5d2b] font-semibold text-lg"      data-aos="fade-up"
                data-aos-delay={index * 200 + 900}>
                {step.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="mt-2 text-gray-500 text-sm max-w-xs"   data-aos="fade-up"
                data-aos-delay={index * 200 + 1000}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

