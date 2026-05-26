import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center px-6 relative overflow-hidden">

      {/* Background Blur */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-orange-300/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-yellow-200/30 rounded-full blur-3xl"></div>

      <div
        data-aos="zoom-in"
        data-aos-duration="1000"
        className="relative z-10  backdrop-blur-xl  rounded-3xl p-10 md:p-16 max-w-2xl w-full text-center "  >
        {/* 404 Number */}
        <h1
          data-aos="fade-down"
          data-aos-duration="1200"
          className="text-8xl md:text-[140px] font-black text-orange-500 leading-none animate-pulse" >
          404
        </h1>

        {/* Title */}
        <h2
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-6 text-3xl md:text-4xl font-bold text-gray-800" >
          Oops! Page Not Found
        </h2>

        {/* Description */}
        <p
          data-aos="fade-up"
          data-aos-delay="400"
          className="mt-4 text-gray-600 text-lg leading-relaxed"  >
          The page you are looking for might have been removed,
          renamed, or is temporarily unavailable.
        </p>

        {/* Buttons */}
        <div
          data-aos="fade-up"
          data-aos-delay="600"
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4" >
          <Link
            to="/"
            className="px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg transition-all duration-300 hover:scale-105"
          >
            Go Back Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="px-8 py-3 rounded-full border border-orange-400 text-orange-500 hover:bg-orange-50 font-semibold transition-all duration-300"
          >
            Previous Page
          </button>
        </div>

        {/* Bottom Text */}
        <p
          data-aos="fade-up"
          data-aos-delay="800"
          className="mt-8 text-sm text-gray-500"
        >
          A4Assam • Explore Assam Culture, Tourism & Heritage
        </p>
      </div>
    </div>
  );
}

export default NotFound;