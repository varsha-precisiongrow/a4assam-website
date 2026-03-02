

import { FaFacebookF, FaTwitter, FaInstagram, FaPinterestP, FaYoutube, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import logo from '../assets/assam4-logo.png'
import { Link } from "react-router-dom";
// import nine from '../assets/icons/6.png'
import six from '../assets/icons/14.png'
import thirteen from '../assets/icons/13.png'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-t from-green-900 via-green-800 to-green-900 text-gray-300 overflow-hidden">
      
      {/* Decorative Shapes */}
      <div className="absolute -top-10 -left-10 w-32 h-32 bg-yellow-500 rounded-full opacity-20 animate-pulse "></div>
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-orange-300 rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-40 -right-10 w-32 h-32 bg-blue-400 rounded-full opacity-10 animate-pulse"></div>
      {/* <img src={nine} alt="shape" loading="lazy" className="absolute bottom-66 left-32 z-50 w-36 h-36 opacity-10 animate-pulse hidden md:block" /> */}
      <img src={six} alt="shape" loading="lazy" className="absolute bottom-10 left-10 z-50 w-36 h-36 opacity-10 animate-pulse hidden md:block" />
      <img src={thirteen} alt="shape1" loading="lazy" className="absolute top-36 right-70 z-50 w-24 h-24 opacity-10 animate-pulse" />

      {/* Newsletter Section */}
      <div className="border-b border-green-700">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
       <h3 className="text-white font-semibold leading-tight text-xl sm:text-2xl md:text-3xl lg:text-3xl">
        Subscribe to our newsletter & be informed about news and offers</h3>


          {/* Social Icons */}
          <div className="flex gap-3">
            {[
              { icon: <FaFacebookF size={18} />, color: "text-blue-400", link: "/facebook" },
              { icon: <FaTwitter size={18} />, color: "text-sky-400", link: "/twitter" },
              { icon: <FaInstagram size={18} />, color: "text-pink-500", link: "/instagram" },
              // { icon: <FaPinterestP size={18} />, color: "text-red-600", link: "/pinterest" },
              { icon: <FaYoutube size={18} />, color: "text-red-500", link: "/youtube" },
            ].map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="w-10 h-10 flex items-center justify-center rounded-full border border-lime-400 cursor-pointer transition-all duration-300 hover:bg-sky-600"
              >
                <span className={`${item.color} hover:text-white transition-colors duration-300`}>
                  {item.icon}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Company Info */}
        <div>
          <img src={logo} alt="assam4logo" loading="lazy" className="w-52 h-20 mb-3"/>

          <ul className="space-y-3 text-lg text-white">
            <li className="flex items-start gap-2"><FaMapMarkerAlt className="mt-1 text-lime-400 text-5xl"/> 1st Floor, NERAMAC Complex, Panjabari Road, Six Mile, Guwahati, Assam, PIN - 781022.</li>
            <li className="flex items-center gap-2"><FaPhoneAlt className="text-lime-400"/> Landline: +91 361-4526386 </li>
            <li className="flex items-center gap-2"><FaEnvelope className="text-lime-400"/> mail@precisiongrow.co.in</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold text-lime-400 mb-4">Our Services</h3>
       <ul className="space-y-0 text-lg text-white">
            {[
              { name: "Assam Tourism", to: "/about-us/assam-tourism" },
              { name: "Culture of Assam", to: "/about-us/culture-of-assam" },
              { name: "National Parks", to: "/about-us/national-parks" },
              { name: "What to Buy", to: "/services/what-to-buy" },
              { name: "Food Processing", to: "/business/food-processing" },
              { name: "Herbal Medicine", to: "/business/herbal-medicine" },
            ].map((item, idx) => (
              <li key={idx} className="group relative cursor-pointer">
                <Link to={item.to} className="flex items-center">
                  <span className="mr-2 text-3xl text-lime-400">›</span>
                  <span className="transition-all duration-300 group-hover:underline group-hover:text-yellow-300 group-hover:underline-offset-8">
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold text-lime-400 mb-4">Links</h3>
          <ul className=" text-lg text-white">
            {[
              { label: "About Us", path: "/about-us" },
              { label: "Services", path: "/services/health-welfare" },
              { label: "Government", path: "/governments/whoiswho" },
              { label: "Business", path: "/business/bamboo" },
              { label: "Sectors", path: "/governments/sectors" },
              { label: "Contact", path: "/contact-us" },
            ].map((item, idx) => (
              <li key={idx} className="group relative cursor-pointer">
                <Link to={item.path} className="flex items-center gap-2 transition-all duration-300 group-hover:text-yellow-400">
                  <span className="text-3xl text-lime-400">›</span> {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-yellow-400 transition-all duration-300 group-hover:w-30 "></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>


        {/* Resources */}
        <div>
          <h3 className="text-xl font-semibold text-lime-400 mb-4">Resources</h3>


        <ul className="text-lg font-semibold text-white">
          {[
            { name: "Act East Policy", to: "/business/act-east-policy" },
            { name: "Startup Policy", to: "/business/startup-policy" },
            { name: "State Policies", to: "/business/state-policies" },
            { name: "Industrial Parks", to: "/business/industrial-parks" },
            { name: "Infrastructure", to: "/business/trade-infrastructure" },
            { name: "Horticulture", to: "/business/horticulture" },
          ].map((item) => (
            <li key={item.name} className="group relative">
              <Link to={item.to} className="flex items-center cursor-pointer">
                <span className="mr-2 text-3xl text-lime-400">›</span>
                <span className="transition-all duration-300 group-hover:underline group-hover:underline-offset-8 group-hover:text-yellow-400">
                  {item.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-green-700">
        <div className="max-w-7xl mx-auto px-6 pb-8 pt-2 flex flex-col md:flex-row items-center justify-center">
          <p className="text-sm text-center">
            © 2026{" "}
            <Link
              to="https://precisiongrow.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sky-500 hover:underline hover:underline-offset-4 transition-all duration-300"
            >
              Precision Grow
            </Link>{" "}
            | All Rights Reserved
          </p>
        </div>

      </div>
    </footer>
  );
}
