import { useEffect, useState } from "react";
import NewsCard from "./NewsCard";

const newsList = [
  {
    img: "https://images.hindustantimes.com/img/2021/05/10/1600x900/d0187130-a7e5-11eb-bd92-50c597879412_1619638164082_1620615911859.jpg",
    title: "Magnitude Earthquake Hits Assam",
    desc: "magnitude earthquake struck central Assam early Monday morning; the tremor jolted residents across multiple districts, but there were no immediate reports of injuries or structural damage.",
    date: "Jan 5, 2026",
    readMoreLink: "https://www.google.com/search?q=earthquake+impact+Assam&tbm=nws",
  },
  {
    img:"https://cf-img-a-in.tosshub.com/lingo/itne/images/story/202407/6692500d6eb8e-himanta-biswa-sarma-meets-doner-minister-jyotiraditya-m-scindia--discusses-crucial-initiatives-for-135940461-16x9.jpg",
    title: "Assam BJP to Roll Out Statewide Wall Writing Drive",
    desc: "The BJP launched a statewide wall writing campaign as part of political outreach ahead of the 2026 Assam Assembly polls, starting January 5.",
    date: "Jan 4, 2026",
    readMoreLink: "https://www.google.com/search?q=political+wall+art+India&tbm=nws",
  },
  {
    img: "https://cdn.shortpixel.ai/spai/q_lossy+ret_img+to_webp/thenewsmill.com/wp-content/uploads/2025/12/ANI-20251217151201.jpg",
    title: "Assam CM Distributes Seed Capital to 54,000 Women",
    desc: "CM Himanta Biswa Sarma handed out ₹10,000 seed capital to more than 54,000 women across Mangaldoi and Sarupathar to support entrepreneurship and local business.",
    date: "Jan 5, 2026",
    readMoreLink: "https://www.google.com/search?q=government+cheque+distribution+event+India&tbm=nws",
  },
  {
    img: "https://www.shutterstock.com/image-photo/guwahatiindia07-may-2024-people-wait-600nw-2460006605.jpg",
    title: "Assam Assembly Elections 2026: Major Student & Women Incentives Announced",
    desc: "New welfare measures were introduced, including monthly stipends for students and one-time cash benefits for women ahead of the election.",
    date: "Jan 3, 2026",
    readMoreLink: "https://www.google.com/search?q=student+stipend+announcement+India&tbm=nws",
  },
  {
    img:"https://media.gettyimages.com/id/1237565330/photo/assam-book-fair.jpg?s=1024x1024&w=gi&k=20&c=1wvOsvjvawKbd2d4nNwef_zIwMa35DmM9mD5USHzHIY=",
    title: "Novel Literary Yearbook Launched at Assam Book Fair",
    desc: "The Assam Tribune launched its Yearbook 2026, featuring a literary anthology at the Guwahati Book Fair",
    date: "Jan 3, 2026",
    readMoreLink: "https://www.google.com/search?q=book+fair+Guwahati&tbm=nws",
  },
  {
    img:"https://www.ibef.org/uploads/states/Aassam2-April-2025.png",
    title: "Assam CM Says Economy is Fastest-Growing in India",
    desc: "According to the RBI, Assam’s economy grew ~45% between 2000 and 2025, making it one of India’s fastest-growing states.",
    date: "Jan 2, 2026",
    readMoreLink: "https://www.google.com/search?q=Assam+economy+growth+chart&tbm=nws",
  },
  {
    img:"https://media.assettype.com/english-sentinelassam%2Fimport%2Fh-upload%2F2022%2F08%2F11%2F373926-ambu.webp",
    title: "108 Emergency Services Handled 23,000+ Cases Amid Staff Unrest",
    desc: "State emergency 108 services maintained operations despite ongoing staff challenges, underscoring essential worker efforts.",
    date: "Jan 2, 2026",
    readMoreLink: "https://www.google.com/search?q=ambulance+service+India&tbm=nws",
  },
  {
    img:"https://assamtribune.com/h-upload/2025/06/23/1722911-kotalgoorie-tea-estate-protest.webp",
    title: "Neglected Haflong–Silchar Road Sparks Outrage",
    desc: "Residents in Retzawl protested poor road conditions; local women’s association flagged safety concerns.",
    date: "Jan 5, 2026",
    readMoreLink: "https://www.google.com/search?q=road+protest+India&tbm=nws",
  },
  {
    img:"https://img-cdn.publive.online/fit-in/1200x675/filters:format(webp)/pratidin/media/media_files/2025/01/10/JyEjwJNSANntwTTqIBOr.jpeg",
    title: "Magh Bihu Preparations Underway Across Assam",
    desc: "Communities are gearing up for traditional Magh Bihu buffalo & bulbul fights, highlighting cultural heritage.",
    date: "Jan 6, 2026",
    readMoreLink: "https://www.google.com/search?q=Bihu+festival+Assam&tbm=nws",
  },
  {
    img: "https://akm-img-a-in.tosshub.com/indiatoday/images/story/202103/himanta_biswa_new_1200x768.png?size=690:388",
    title: "AAP Launches Membership Drive in Upper Assam",
    desc: "AAP kicked off a new membership campaign in Upper Assam to expand influence before the Assembly elections.",
    date: "Jan 6, 2026",
    readMoreLink: "https://www.google.com/search?q=AAP+rally+Assam&tbm=nws",
  },
];

export default function LatestNews() {
  // 🔹 RESPONSIVE ITEMS COUNT
  const getItemsPerSlide = () => {
    if (window.innerWidth >= 1024) return 3; // desktop
    if (window.innerWidth >= 640) return 2;  // tablet
    return 1; // mobile
  };

  const [itemsPerSlide, setItemsPerSlide] = useState(getItemsPerSlide());
  const [currentSlide, setCurrentSlide] = useState(0);

  // 🔄 HANDLE RESIZE
  useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(getItemsPerSlide());
      setCurrentSlide(0); // reset slide on resize
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🔁 CYCLIC SLIDES (NO EMPTY SLIDE)
  const slides = [];
  for (let i = 0; i < newsList.length; i += itemsPerSlide) {
    const slide = [];
    for (let j = 0; j < itemsPerSlide; j++) {
      slide.push(newsList[(i + j) % newsList.length]);
    }
    slides.push(slide);
  }

  // ⏱ AUTO PLAY (1 by 1 on mobile)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="mb-70 relative bg-green-900 bg-[url('https://greenola.casethemes.net/wp-content/uploads/2025/04/home2-bg-leaf-1.webp')] bg-cover bg-center bg-no-repeat h-[600px] ">
      
      {/* ================= HEADER ================= */}
      <div className=" py-10 text-center text-white max-w-7xl mx-auto px-4">
        <h5 className="text-3xl sm:text-4xl md:text-5xl font-serif text-yellow-600 mb-2 text-yellow-600 script-title font-bold"data-aos="fade-down">
          Latest News
        </h5>

        <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" data-aos="fade-right">
          Latest Assam <span className="text-yellow-600">News</span> Headlines
        </h2>

        <p className="text-gray-200 text-sm sm:text-base max-w-4xl mx-auto" data-aos="fade-up">
          Stay updated with the top news from Assam covering politics, culture,
          public services, festivals, and major developments shaping the state today.
        </p>
      </div>

      {/* ================= CARDS ================= */}
      <div className="absolute  left-1/2 -translate-x-1/2 w-full ">
        <div className="max-w-7xl mx-auto px-4">
          
          <div
            className={`grid gap-6 ${
              itemsPerSlide === 1
                ? "grid-cols-1"
                : itemsPerSlide === 2
                ? "grid-cols-2"
                : "grid-cols-3"
            }`}
          >
            {slides[currentSlide].map((news, idx) => (
              <div key={idx}  data-aos="fade-up" data-aos-duration="1000"
                      data-aos-delay={idx * 600} className="h-full flex">
                <NewsCard {...news} />
              </div>
            ))}
          </div>

          {/* ================= DOT PAGINATION ================= */}
          <div className="flex justify-center gap-3 mt-8">
            {slides.map((_, dot) => (
              <button
                key={dot}
                onClick={() => setCurrentSlide(dot)}
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                  currentSlide === dot
                    ? "bg-yellow-500 scale-125"
                    : "bg-yellow-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}