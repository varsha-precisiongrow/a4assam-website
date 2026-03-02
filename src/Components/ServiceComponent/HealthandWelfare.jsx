
import React from "react";
import icon1 from "../../assets/icons/1.png";
import icon2 from "../../assets/icons/2.png";
import icon3 from "../../assets/icons/3.png";
import icon4 from "../../assets/icons/4.png";
import icon5 from "../../assets/icons/5.png";
// import icon6 from "../../assets/icons/6.png";
import icon9 from "../../assets/icons/9.png";
import icon10 from "../../assets/icons/10.png";
import icon11 from "../../assets/icons/11.png";
import icon12 from "../../assets/icons/12.png";
import icon15 from "../../assets/icons/15.png";
import HospitalTable from "./HospitalTable";
import { Helmet } from "react-helmet-async";

export default function BetiBachao() {
  return (
    <>

     <Helmet>
      <title>Health & Welfare in Assam | A4Assam</title>
      <meta name="description" content="Explore Assam’s healthcare and welfare information. Get help with health services, support programs, and medical guidance now!" />
       <link rel="canonical" href="https://a4assam.com/services/health-welfare" />
    </Helmet>

      <section className="w-full bg-gradient-to-b from-orange-50 to-white pt-24 relative">

        {/* Decorative Icons */}
        <img src={icon15} alt="icon15" loading="lazy" data-aos="zoom-in" className="w-14 absolute left-10 top-10 object-contain hover:scale-110 transition hidden md:block" />
        <img src={icon12} alt="icon18" loading="lazy" data-aos="zoom-in" data-aos-delay="100" className="w-32 absolute right-5 top-5 object-contain hover:scale-110 transition opacity-50 hidden md:block" />
        <img src={icon10} alt="icon17" loading="lazy" data-aos="zoom-in" data-aos-delay="200" className="w-24 absolute left-10 bottom-20 object-contain hover:scale-110 transition hidden md:block" />
        <img src={icon11} alt="icon16" loading="lazy" data-aos="zoom-in" data-aos-delay="300" className="w-28 absolute right-10 bottom-20 opacity-50 object-contain hover:scale-110 transition hidden md:block" />

        {/* CONTENT */}
        <div className="max-w-7xl mx-auto px-4">

          <h1 data-aos="fade-down" className="text-4xl font-bold text-center text-orange-700 mb-4">
            Beti <span className="text-blue-900">Bachao</span> Beti{" "}
            <span className="text-blue-900">Padhao</span>
          </h1>

          <p data-aos="fade-up" className="text-center max-w-6xl mx-auto mb-12">
            The Prime Minister launched the Beti Bachao Beti Padhao Scheme on
            22nd January 2015 at Panipat in Haryana to address declining child
            sex ratio and promote girl child education.
          </p>

          <h2 data-aos="fade-up" className="text-2xl font-semibold text-orange-600 text-center">
            Key Objectives <span className="text-blue-900">in Assam</span>
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 my-5 pb-5">
            <li data-aos="fade-up" data-aos-delay="100" className="flex gap-3 p-4 lg:border-r lg:border-gray-300">
              <span className="mt-2 h-2 w-2 rounded-full bg-gray-700 shrink-0"></span>
              <span>Improved school enrollment of girls</span>
            </li>

            <li data-aos="fade-up" data-aos-delay="200" className="flex gap-3 p-4 lg:border-r lg:border-gray-300">
              <span className="mt-2 h-2 w-2 rounded-full bg-gray-700 shrink-0"></span>
              <span>Promote education and retention of girls in schools</span>
            </li>

            <li data-aos="fade-up" data-aos-delay="300" className="flex gap-3 p-4 lg:border-r lg:border-gray-300">
              <span className="mt-2 h-2 w-2 rounded-full bg-gray-700 shrink-0"></span>
              <span>Empower girls through awareness and community participation</span>
            </li>

            <li data-aos="fade-up" data-aos-delay="400" className="flex gap-3 p-4">
              <span className="mt-2 h-2 w-2 rounded-full bg-gray-700 shrink-0"></span>
              <span>Encourage a positive shift in societal attitudes</span>
            </li>
          </ul>

          {/* LEFT IMAGE + RIGHT CONTENT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* LEFT SIDE IMAGE */}
            <div data-aos="fade-right" className="relative">
              <img
                src="https://i0.wp.com/www.opindia.com/wp-content/uploads/2025/01/Beti-Bachao-Beti-Padhao-10-years.jpg?resize=696%2C398&ssl=1"
                alt="Beti Bachao Beti Padhao" loading-lazy
                className="rounded-xl shadow-lg"
              />

              <img
                src={icon9} alt="icon9" loading="lazy"
                data-aos="zoom-in"
                data-aos-delay="200"
                className="w-20 absolute -top-10 -left-10 object-contain hover:scale-110 transition"
              />
            </div>

            {/* RIGHT SIDE CONTENT */}
            <div data-aos="fade-left" className="p-6 rounded-xl space-y-4">

              <h2 className="text-2xl font-semibold text-orange-600">
                Progress <span className="text-blue-900">&</span> Impact
              </h2>

              <p>
                Assam has witnessed encouraging progress under the BBBP initiative.
                Increased awareness campaigns, school enrollment drives, and
                grassroots participation have contributed to visible improvements.
              </p>

              <ul className="list-disc list-inside space-y-2">
                <li>Improved school enrollment of girls</li>
                <li>Promote education and retention of girls in schools</li>
                <li>Empower girls through awareness and community participation</li>
                <li>Encourage a positive shift in societal attitudes</li>
              </ul>

              <p className="text-left">
                Beti Bachao Beti Padhao continues to shape a more equal and educated
                society in Assam.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Second Section */}
      <section className="bg-gradient-to-b from-orange-50 to-white relative">

        <img src={icon1} data-aos="zoom-in" className="w-14 absolute left-10 z-10 top-10 object-contain hover:scale-110 transition hidden md:block opacity-20 animate-pulse" />
        <img src={icon2} data-aos="zoom-in" data-aos-delay="100" className="w-40 absolute right-36 top-10 object-contain hover:scale-110 transition hidden md:block opacity-20 animate-pulse" />
        <img src={icon3} data-aos="zoom-in" data-aos-delay="200" className="w-24 absolute left-10 bottom-10 object-contain hover:scale-110 transition hidden md:block opacity-20 animate-pulse" />
        <img src={icon4} data-aos="zoom-in" data-aos-delay="300" className="w-14 absolute left-1/8 top-1/2 object-contain hover:scale-110 transition hidden md:block opacity-20 animate-pulse" />
        <img src={icon5} data-aos="zoom-in" data-aos-delay="400" className="w-28 absolute  opacity-20 animate-pulse right-10 top-1/2 object-contain hover:scale-110 transition hidden md:block" />
        {/* <img src={icon6} data-aos="zoom-in" data-aos-delay="500" className="w-36 absolute right-64 -bottom-16 object-contain hover:scale-110 transition hidden md:block" /> */}

        <div className="max-w-7xl mx-auto">
          <h2 data-aos="fade-down" className="text-2xl font-bold text-center py-6 text-blue-900">
            Cancer <span className="text-orange-600">Hospitals</span> in Assam
          </h2>

          <div data-aos="fade-up">
            <HospitalTable />
          </div>
        </div>

      </section>
    </>
  );
}
