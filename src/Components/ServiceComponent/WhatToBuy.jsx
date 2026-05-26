import React from 'react'
import leaf1 from '../../assets/icons/leaf1.webp'
import leaf6 from '../../assets/icons/leaf6.webp'
import leaf4 from '../../assets/icons/leaf4.webp'
import leaf5 from '../../assets/icons/leaf5.webp'
import { Helmet } from "react-helmet-async";
const extraContent = [
  {
    id: 1,
    heading: "Assam Tea",
    text: "Assam Tea is one of the most famous tea varieties in the world, grown in the fertile Brahmaputra Valley of Assam. Known for its strong, bold flavor and deep amber color, Assam tea is widely used in breakfast blends and milk tea.",
    img: "https://t4.ftcdn.net/jpg/12/04/52/29/360_F_1204522950_kAnNi0yHpatZVYFGolzh5GCqvhuqZ0bS.jpg",
    afterImgText: "The warm climate, heavy rainfall, and rich soil of Assam create ideal conditions for tea cultivation. Tea gardens in Assam play a major role in the state’s economy and provide employment to millions of people."
  },
  {
    id: 2,
     heading: "Assamese Jewellery",
    text: "Assamese jewellery is a unique blend of traditional artistry and cultural heritage, crafted with intricate designs that reflect the rich traditions of Assam. Known for its exquisite gold, silver, and filigree work, Assamese jewellery includes iconic pieces like Gamkharu (bangles), Junbiri (necklaces), Haatkadi (handcrafted earrings), and Thuria (traditional rings). Each piece is carefully handcrafted by skilled artisans, preserving age-old techniques passed down through generations, making it highly valued both locally and internationally.",
    img: "https://retailjewellerindia.com/wp-content/uploads/COVER-Assam-jewellery-makers-2.jpg",

    afterImgText: "Apart from its aesthetic appeal, Assamese jewellery holds cultural and symbolic significance in various ceremonies and festivals. Worn during weddings, Bihu celebrations, and other auspicious occasions, it not only enhances the wearer’s beauty but also represents the heritage and identity of the Assamese community. Today, Assamese jewellery continues to thrive, with modern adaptations blending tradition with contemporary styles, making it a sought-after treasure for collectors and fashion enthusiasts alike."
  },
  {
    id: 3,
    heading: "Cane and Bamboo",
    text: "Assam is famous for its traditional cane and bamboo craftsmanship. Artisans use these materials to make furniture, baskets, mats, and decorative items that are lightweight, durable, and eco-friendly. These products are valued both in India and abroad.",

    img: "https://5.imimg.com/data5/SELLER/Default/2023/4/303469593/CO/KS/ES/62235235/whatsapp-image-2022-09-11-at-3-04-40-pm-2-copy.jpeg",

    afterImgText: "Cane and bamboo items also reflect Assam’s cultural heritage. Skilled craftsmen combine traditional patterns with modern designs, supporting local livelihoods and preserving the state’s rich artisanal legacy."

  }
];
const WhatToBuy = () => {
  return (
    <>
         <Helmet>
            <title>Assam Shopping Guide | Souvenirs & Silk</title>
            <meta name="description" content="Explore top Assam products like Muga silk, bamboo crafts, and local specialties. Shop authentic Assamese items now! " />
             <link rel="canonical" href="https://a4assam.com/services/what-to-buy" />
          </Helmet>

     <section className='relative'>
       <img src={leaf1} alt="shape" loading="lazy" className="fixed top-0 left-0 z-50 w-36 h-36 opacity-20 animate-pulse hidden md:block" />
       <img src={leaf1} alt="shape1" loading="lazy" className="fixed top-0 right-0 z-50 w-36 h-36 opacity-20 animate-pulse hidden md:block" />
       <img src={leaf6} alt="shape2" loading="lazy" className="absolute bottom-0 right-0 z-50 w-36 h-36 opacity-20 animate-pulse hidden md:block" />
        <img src={leaf6} alt="shape3" loading="lazy" className="absolute bottom-0 left-0 z-50 w-36 h-36 opacity-20 animate-pulse hidden md:block" />
        <img src={leaf4} alt="shape4" loading="lazy" className="fixed top-96 right-0 z-50 w-36 h-36 opacity-20 animate-pulse hidden md:block" />
        <img src={leaf5} alt="shape5" loading="lazy" className="fixed top-96 left-0 z-50 w-36 h-36 opacity-20 animate-pulse hidden md:block" />

        
    <div className="container mx-auto flex  pt-28">

      {/* LEFT SECTION (Scrollable) */}
      <div className="w-2/3 overflow-y-auto p-6 border-r border-sky-600">
        <h1 className="text-2xl font-semibold text-blue-900 border-b border-sky-600 pb-2">
          Assam Silk
        </h1>

        <p className="mt-4 text-gray-700 leading-relaxed">
          An exclusive traditional dress, Mekhela Chadar woven with silk
          is indigenous to Brahmaputra Valley in Assam. Popularly known as Assam silk it denotes the three major types
          of indigenous wild silks produced in Assam  Golden Muga,
          White Pat and warm Eri Silk.
        </p>

        <p className="mt-3 text-gray-700 leading-relaxed">
          “Sualkuchi” a few kilometers away from the capital city of
          Guwahati is the center of Assam silk industry.
        </p>

        <img
          src="https://s7ap1.scene7.com/is/image/incredibleindia/muga-silk-assam-craft-hero?qlt=82&ts=1727012318071"
          alt="Assam Silk"
          className="my-6 w-full max-w-xl rounded shadow"
        />

        <p className="text-gray-700 leading-relaxed">
        Muga culture is endemic to erstwhile Assam is the largest producers of Muga silk in the world. Though Assam produces all the 4 varieties of silk, yet major emphases have been given in production of Muga and Eri Silk which are popularly as Vanya Silk. Assam Contributes 95% and 65% of country’s total Muga and Eri production respectively.Assam received the Geographical Indication (GI) tag for Muga silk in 2007.
        </p>

        {/* Extra content to show scrolling */}
         <div className="mt-10 space-y-8">
          {extraContent.map((item , index) => (
            <div key={item.id} className="space-y-4" data-aos="fade-right" >

                  {/* Heading */}
               <h3 className="text-xl font-semibold text-blue-900">{item.heading}</h3>
              {/* Paragraph before image */}
              <p className="text-gray-700 leading-relaxed">{item.text}</p>

              {/* Image */}
              {item.img && (
                <img
                  src={item.img}
                  alt={`Content ${item.id}`}
                  className="w-full max-w-xl rounded shadow"
                />
              )}

              {/* Paragraph after image */}
              {item.afterImgText && (
                <p className="text-gray-600 leading-relaxed">{item.afterImgText}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SECTION (Fixed Height) */}
      <div className="w-1/3 h-screen sticky top-0 p-6 bg-gray-50">
        <h2 className="text-2xl font-semibold text-blue-900 border-b border-sky-600  pb-2"   data-aos="fade-down"  data-aos-duration="1000"  data-aos-once="true"> 
          Coronavirus
        </h2>

        <img
          src="https://th-i.thgim.com/public/news/national/sbfhih/article32299873.ece/alternates/LANDSCAPE_1200/THJC-COVID-19"
          alt="Coronavirus"   className="my-6 w-full rounded" data-aos="zoom-out"    />

        <p className="text-gray-700 leading-relaxed"   data-aos="fade-up"data-aos-delay="300" data-aos-duration="1000"data-aos-once="true">
                In Assam, COVID-19 affected public health and daily life across the state. The government took preventive steps such as testing, isolation, lockdowns, and awareness campaigns to control the spread of the virus. Dedicated COVID hospitals and health centers were set up to provide proper treatment and care.
        </p>

        <p className="mt-3 text-gray-700 leading-relaxed"   data-aos="fade-up"    data-aos-delay="400"   data-aos-duration="1000"     data-aos-once="true">
        Vaccination drives across Assam helped reduce serious illness and deaths. Healthcare workers and volunteers played an important role in reaching people in both urban and rural areas. Even now, people are advised to maintain hygiene and stay alert to prevent future outbreaks.
        </p>
      
      </div>
    </div>
</section>   

 </>
  );
};

export default WhatToBuy;
