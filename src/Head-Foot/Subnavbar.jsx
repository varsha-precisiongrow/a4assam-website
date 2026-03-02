

import { useState, useEffect } from "react";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { BsTelephone } from "react-icons/bs";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/assam4-logo.png";
import { FiMenu, FiX, FiSearch, FiChevronDown } from "react-icons/fi";
import { RiArrowDropDownLine } from "react-icons/ri";

export default function Subnavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileAbout, setMobileAbout] = useState(false);
const [mobileGov, setMobileGov] = useState(false);
const [mobileBusiness, setMobileBusiness] = useState(false);

  /* MAIN NAV LINKS */
const navLinks = [
 
  { name: "About", href: "/about-us" },
  { name: "Services", href: "/services" },
  { name: "Government", href: "#" },
  { name: "Business", href: "#" },
  { name: "Contact", href: "/contact-us" },
];

/* ABOUT MEGA MENU DATA */
const aboutMegaMenu = {
  image: {
    src: "https://www.indianholiday.com/wordpress/wp-content/uploads/2025/06/Rang-Ghar.jpg",
    title: "Historic Rang Ghar",
  },
  columns: [
    {
      title: "About Assam",
      links: [
        { label: "State Anthem", path: "/about-us/state-anthem" },
        { label: "State Symbols", path: "/about-us/state-symbols" },
        { label: "Assam History", path: "/about-us/assam-history" },
        { label: "Culture of Assam", path: "/about-us/culture-of-assam" },
        { label: "Assam Tourism", path: "/about-us/assam-tourism" },
        { label: "How to Reach", path: "/about-us/how-to-reach" },
        { label: "Contact Us", path: "/contact-us" },
      ],
    },
    {
      title: "Our Profile",
      links: [
        { label: "Assam at a Glance", path: "/about-us/assam-at-a-glance" },
        { label: "Assam Assembly", path: "/about-us/assembly" },
        { label: "Districts", path: "/about-us/districts" },
        { label: "Environment", path: "/about-us/environment" },
        { label: "Biodiversity", path: "/about-us/biodiversity" },
        { label: "National Parks", path: "/about-us/national-parks" },
        { label: "Wildlife Sanctuaries", path: "/about-us/wildlife" },
      ],
    },
    {
      title: "Destinations",
      links: [
        { label: "Fair & Festivals", path: "/about-us/festivals" },
        { label: "Islands", path: "/about-us/islands" },
        { label: "Museums & Galleries", path: "/about-us/museums" },
        { label: "River Cruises", path: "/about-us/river-cruises" },
        { label: "Science & Astronomy", path: "/about-us/science-astronomy" },
        { label: "Temples", path: "/about-us/temples" },
      ],
    },
  ],
};
const businessMegaMenu = {
  image: {
    src: "https://assam.gov.in/themes/swf/images/bg-img/business-menu-img.jpg",
    title: "Ease Of Doing Business",
  },
  columns: [
    {
      title: "Potential Sectors",
      links: [
        { label: "Bamboo", path: "/business/bamboo" },
        { label: "Food Processing", path: "/business/food-processing" },
        { label: "Herbal Medicine", path: "/business/herbal-medicine" },
        { label: "Horticulture", path: "/business/horticulture" },
      ],
    },
    {
      title: "Facilities",
      links: [
        { label: "Ease of Doing Business", path: "/business/ease-of-doing-business" },
        { label: "E-procurement", path: "/business/e-procurement" },
        { label: "Industrial Parks", path: "/business/industrial-parks" },
        { label: "Trade Infrastructure", path: "/business/trade-infrastructure" },
      ],
    },
    {
      title: "Starting a Business",
      links: [
        { label: "Act East Policy", path: "/business/act-east-policy" },
        { label: "Assam Startup Policy", path: "/business/startup-policy" },
        { label: "How to Invest", path: "/business/how-to-invest" },
        { label: "State Policies", path: "/business/state-policies" },
      ],
    },
  ],
};
  const governmentMenu = [
    { label: "Who is Who", path: "/governments/whoiswho" },
    { label: "Sectors", path: "/governments/sectors" },
  ];
    const servicesMenu = [
    { label: "Health and Welfare", path: "/services/health-welfare" },
    { label: "What to Buy", path: "/services/what-to-buy" },
  ];

  // 🔥 NEW STATES (from Subnavbar)
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // 🔥 HIDE ON SCROLL LOGIC
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false); // scroll down → hide
      } else {
        setShowNavbar(true); // scroll up → show
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      {/* 🔥 FIXED + CENTERED NAVBAR */}
      <header
        className={`fixed top-0 left-1/2 -translate-x-1/2 z-50 w-[80%] xl:w-[80%] transition-transform duration-500 ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* FULL WIDTH BG WITH ROUNDED BOTTOM */}
        <div className="bg-white border-b-4 border-sky-600 rounded-bl-[25px] rounded-br-[25px] shadow-2xl">

          {/* CONTENT CONTAINER */}
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between h-20">

              {/* LOGO */}
                <NavLink to="/" className="flex items-center">
                 <img  src={logo}  alt="AssamLogo" className="h-16 w-auto cursor-pointer" />
                </NavLink>

              {/* DESKTOP NAV */}
              <nav className="hidden lg:flex items-center  font-medium relative">
                {navLinks.map((link) => {
                  if (link.name === "About") {
                    return (
                      <div key={link.name} className="group relative">
                        <NavLink  to={link.href}
                          className="px-3 py-2 text-xl rounded-full hover:bg-yellow-400 hover:text-black transition flex items-center gap-2" > About
                          <FiChevronDown className="transition-transform duration-300 group-hover:rotate-180" />
                        </NavLink>
                          

                        {/* ABOUT MEGA MENU */}
                        <div className="absolute left-1/2 top-full -translate-x-1/2 mt-6 w-[1100px] bg-white border-b-4 border-sky-600 shadow-2xl rounded-lg
                          opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300" >
                          <div className="grid grid-cols-4 gap-8 p-8">
                            <div>
                              <img
                                src={aboutMegaMenu.image.src}
                                alt="Rang Ghar"
                                className="w-full h-44 object-cover"
                              />
                              <p className="mt-3 text-orange-600 font-semibold">
                                {aboutMegaMenu.image.title}
                              </p>
                            </div>

                            {aboutMegaMenu.columns.map((col, idx) => (
                              <div key={idx}>
                                <h4 className="text-orange-600 font-semibold mb-3">
                                  {col.title}
                                </h4>
                                <ul className="space-y-3 text-gray-700">
                                  {col.links.map((item, i) => (
                                    <li key={i}>
                                      <NavLink
                                        to={item.path}
                                        className="flex items-center gap-2 hover:text-orange-600 transition border-b-1 border-gray-200 text-lg"
                                      >
                                        <span>→</span> {item.label}
                                      </NavLink>
                                    </li>
                                  ))} 
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  }
                
               {/* Government Dropdown */}
                   if (link.name === "Government") {
                return (
                  <div key={link.name} className="relative group ">
                    <Link
                      to="#"
                      className="px-3 py-2 text-xl rounded-full hover:bg-yellow-400 hover:text-black transition flex items-center gap-2"
                    >
                      Government
                      <FiChevronDown className=" transition-transform duration-300 group-hover:rotate-180"
                      />
                    </Link>
                    <div className="absolute left-1/2 top-full -translate-x-1/2 mt-6 w-[200px] bg-white border-b-4 border-sky-600 shadow-2xl rounded-lg
                          opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 px-5 py-2" >
                   {governmentMenu.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-center gap-2 hover:text-orange-600 transition border-b-1 border-gray-200 text-lg py-2"
                        >
                      <span>→</span> {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              
                  {/* services Dropdown */}
                   if (link.name === "Services") {
                    return (
                  <div key={link.name} className="relative group ">
                    <Link
                      to="#"
                      className="px-3 py-2 text-xl rounded-full hover:bg-yellow-400 hover:text-black transition flex items-center gap-2"
                    >
                      Services
                      <FiChevronDown className=" transition-transform duration-300 group-hover:rotate-180"
                      />
                    </Link>
                    <div className="absolute left-1/2 top-full -translate-x-1/2 mt-6 w-[250px] bg-white border-b-4 border-sky-600 shadow-2xl rounded-lg
                          opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 px-5 py-2" >
                   {servicesMenu.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="flex items-center gap-2 hover:text-orange-600 transition border-b-1 border-gray-200 text-lg py-2"
                        >
                      <span>→</span> {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

                    {/* BUSINESS MEGA MENU */}
                  if (link.name === "Business") {
                    return (
                      <div key={link.name} className="group relative">
                        <NavLink
                          to={link.href}
                          className="px-3 py-2 text-xl rounded-full hover:bg-yellow-400 hover:text-black transition flex items-center gap-2 " 
                        >
                          Business
                          <FiChevronDown className="transition-transform duration-300 group-hover:rotate-180" />
                        </NavLink>

                        {/* BUSINESS MEGA MENU */}
                        <div
                          className="absolute left-1/2 top-full -translate-x-1/2 mt-6
                          w-[1100px] bg-white shadow-xl rounded-lg
                          opacity-0 invisible group-hover:opacity-100 group-hover:visible
                          transition-all duration-300"
                        >
                          <div className="grid grid-cols-4 gap-8 p-8">
                            <div>
                              <img
                                src={businessMegaMenu.image.src}
                                alt="Business Assam"
                                className="w-full h-44 object-cover "
                              />
                              <p className="mt-4 text-orange-600 font-bold text-xl">
                                {businessMegaMenu.image.title}
                              </p>
                            </div>

                            {businessMegaMenu.columns.map((col, idx) => (
                              <div key={idx}>
                                <h4 className="text-orange-600 font-semibold mb-3">
                                  {col.title}
                                </h4>
                                <ul className="space-y-2 text-gray-700">
                                  {col.links.map((item, i) => (
                                    <li key={i}>
                                      <NavLink
                                        to={item.path}
                                        className="flex items-center gap-2 hover:text-orange-600 transition text-lg border-b-1 border-gray-200"
                                      >
                                        <span>→</span> {item.label}
                                      </NavLink>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <NavLink
                      key={link.name}
                      to={link.href}
                      className="md:px-3 px-1 lg:px-6 py-2 text-xl rounded-full hover:bg-yellow-400 hover:text-black transition"
                    >
                      {link.name}
                    </NavLink>
                  );
                })}
              </nav>

              {/* RIGHT ICONS */}
              <div className="flex items-center gap-5">
                {/* <FiSearch className="hidden sm:block cursor-pointer" />

                <div className="relative hidden sm:block">
                  <HiOutlineShoppingBag />
                  <span className="absolute -top-2 -right-2 bg-green-600 text-xs w-5 h-5 rounded-full flex items-center justify-center text-white">
                    1
                  </span>
                </div> */}

                <div
                  className="hidden xl:flex items-center gap-2
                            bg-lime-700 px-4 py-2 rounded-full
                            text-white font-bold cursor-pointer
                            transition-all duration-300
                            hover:bg-lime-700 hover:scale-105
                            active:scale-95 active:bg-lime-900"
                >
                  <BsTelephone className="text-lg" />
                  <span>Let’s Talk!</span>
                </div>


                {/* MOBILE BUTTON */}
                <button
                  className="lg:hidden text-2xl"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  {menuOpen ? <FiX /> : <FiMenu />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`lg:hidden absolute top-20 left-0 w-full bg-green-900
          transition-all duration-500 overflow-hidden
          ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        >
         
          <nav className="flex flex-col gap-6 px-6 py-6 text-white">

  {/* HOME */}
  <NavLink to="/" onClick={() => setMenuOpen(false)}>
    Home
  </NavLink>

  {/* ABOUT */}
  <div>
    <button
      onClick={() => setMobileAbout(!mobileAbout)}
      className="flex justify-between w-full items-center"
    >
      About
      <FiChevronDown
        className={`transition ${mobileAbout ? "rotate-180" : ""}`}
      />
    </button>

    {mobileAbout && (
      <div className="ml-4 mt-3 flex flex-col gap-3 text-sm text-gray-200">
        {aboutMegaMenu.columns.flatMap(col =>
          col.links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="hover:text-yellow-400"
            >
              → {link.label}
            </NavLink>
          ))
        )}
      </div>
    )}
  </div>

  {/* GOVERNMENT */}
  <div>
    <button
      onClick={() => setMobileGov(!mobileGov)}
      className="flex justify-between w-full items-center"
    >
      Government
      <FiChevronDown
        className={`transition ${mobileGov ? "rotate-180" : ""}`}
      />
    </button>

    {mobileGov && (
      <div className="ml-4 mt-3 flex flex-col gap-3 text-sm text-gray-200">
        {governmentMenu.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setMenuOpen(false)}
          >
            → {item.label}
          </NavLink>
        ))}
      </div>
    )}
  </div>

  {/* BUSINESS */}
  <div>
    <button
      onClick={() => setMobileBusiness(!mobileBusiness)}
      className="flex justify-between w-full items-center"
    >
      Business
      <FiChevronDown
        className={`transition ${mobileBusiness ? "rotate-180" : ""}`}
      />
    </button>

    {mobileBusiness && (
      <div className="ml-4 mt-3 flex flex-col gap-3 text-sm text-gray-200">
        {businessMegaMenu.columns.flatMap(col =>
          col.links.map(link => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
            >
              → {link.label}
            </NavLink>
          ))
        )}
      </div>
    )}
  </div>

  {/* CONTACT */}
  <NavLink to="/contact-us" onClick={() => setMenuOpen(false)}>
    Contact
  </NavLink>

</nav>

        </div>
      </header>
    </>
  );
}
