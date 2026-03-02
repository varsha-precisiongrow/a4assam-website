


import potato from '../../assets/vegetables/potato.jpg'
import brinjal from '../../assets/vegetables/brinjal.webp'
import karela from '../../assets/vegetables/karela.jpg'
import jhinga from '../../assets/vegetables/Jhinga_Ring-guard.png'
import Cabbage from '../../assets/vegetables/cabbage.jpg'
import cauliflower from '../../assets/vegetables/cauliflower.jpg'
import Stat from '../HomeComponents/stat'

export default function Section4Veg() {

  const vegetables = [
    { name: "Potato (Aloo)", description: "Widely grown and used in Assamese dishes. Staple in local cuisine", icon: potato },
    { name: "Brinjal (Begun)", description: "Popular in Assamese cuisine. Cooked in traditional styles", icon: brinjal },
    { name: "Bitter Gourd (Karela)", description: "Known for its unique taste. Rich in nutrients", icon: karela },
    { name: "Ridge Gourd (Jhinga)", description: "Frequently used in Assamese cooking. Healthy and tasty", icon: jhinga },
    { name: "Cabbage (Bandh Gobhi)", description: "Commonly cultivated and used in salads. Cooked in various dishes", icon: Cabbage },
    { name: "Cauliflower (Phool Gobhi)", description: "Widely grown during winter in Assam. Used in curries, stir-fries, and traditional dishes.", icon: cauliflower },
  ];

  return (
    <section className="w-full flex flex-col lg:flex-row relative bg-gray-50">

      {/* LEFT SECTION */}
     <div className="relative w-[35%] min-h-screen bg-[url('https://greenola.casethemes.net/wp-content/uploads/2025/04/home1-bg-studies.webp')] bg-cover bg-center flex items-center justify-center">

  {/* Image Wrapper */}
  <div className="relative ">

    {/* Main Image */}
    <div className="w-[400px] h-[550px] overflow-hidden 
      rounded-tr-[75px] rounded-bl-[75px] border-[8px] border-white">
      <img
        src="https://greenola.casethemes.net/wp-content/uploads/2025/03/ab-img-1-420x589.webp"
        alt="imgs3"
        loading="lazy"
        className="w-full h-full object-cover "
      />
    </div>

    {/* Small Overlay Image */}
    <div className="absolute top-36 -right-24 w-[250px] h-[300px] border-8 border-white
      overflow-hidden rounded-tr-[50px] rounded-bl-[50px] shadow-lg z-20 block lg:hidden xl:block">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3L_4UDPQtGzb0UGTpGtmcs8Pw_IdfgnSXiQ&s"
        alt="imgs"
        loading="lazy"
        className="w-full h-full object-cover "
      />
    </div>

{/* Experience Badge */}
      <div className="absolute -bottom-12 -right-24 bg-lime-400 
        text-green-900 px-10 py-10 text-center shadow-lg
        rounded-tl-2xl rounded-tl-4xl rounded-br-4xl z-20 block lg:hidden xl:block" >
        
        <span className="text-7xl font-semibold leading-none">20</span>
        <p className="text-sm mt-1 leading-tight">
          Years of <br /> Experience
        </p>
      </div>


        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-full lg:w-2/3 min-h-[80vh] lg:min-h-screen bg-[url('https://greenola.casethemes.net/wp-content/uploads/2025/03/ab-bg-1.webp')] bg-cover bg-center shadow-xl overflow-hidden relative p-6 lg:p-12">
        <div className="relative z-10 max-w-6xl mx-auto">
          <span className="inline-block text-2xl font-serif text-yellow-600 script-title font-bold ">
            About Assamese Vegetables
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-green-900 leading-snug mb-6">
            Top 6 Famous Vegetables Grown in <span className='text-yellow-600'>Assam</span>
          </h2>

          {/* Vegetable Cards */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {vegetables.map((veg, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={idx * 400}  // stagger effect
                className="group flex flex-col items-start gap-2 p-4 bg-white rounded-xl shadow hover:shadow-lg 
                          transition duration-300 transform hover:scale-105"
              >
                {/* Image scales separately */}
                <img
                  src={veg.icon}
                  alt={veg.name} loading="lazy"
                  className="w-16 h-16 md:w-20 md:h-20 object-contain mb-2
                            transition-transform duration-300 group-hover:scale-110"
                />

                {/* Card content */}
                <h4 className="font-semibold text-green-900 text-base md:text-lg">
                  {veg.name}
                </h4>
                <p className="text-sm md:text-base text-gray-600">
                  {veg.description}
                </p>
              </div>
            ))}
          </div>


      
        </div>

        {/* Right bottom image */}
        <div className="absolute -bottom-44 right-0 w-48 md:w-80 hidden md:block">
          <img src="https://greenola.casethemes.net/wp-content/uploads/2025/03/coming-img1.webp"
            alt="Decorative"
            className="w-full object-contain"
          />
        </div>
      </div>

      
   {/* STATS → HIDDEN ON MOBILE */}
      <div className="hidden lg:block">
        <Stat />
      </div>
    </section>
  );
}

