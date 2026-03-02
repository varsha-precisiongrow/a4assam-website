// import { Routes, Route } from "react-router-dom";
// import Footer from "./Head-Foot/Footer";
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Business from './Pages/Business'
// import Subnavbar from "./Head-Foot/Subnavbar";
// import Governments from "./Pages/Governments"; 
// import Sectors from './Components/GovernmentComponent/Sectors';
// import WhoIsWho from "./Components/GovernmentComponent/WhoIsWho";
// import WhatToBuy from "./Components/ServiceComponent/WhatToBuy";
// import HealthandWelfare from './Components/ServiceComponent/HealthandWelfare';
// import Contact from './Pages/Contact'
// import ScrollToTop from "./Components/Scrolltotop";
// import RunningGif from "./Components/RunningGif";
// import AboutUs from "./Components/AboutUs";
// import { ReactLenis } from "lenis/react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// import { useEffect } from "react";

// function App() {
  
//   useEffect(() => {
//     AOS.init({
//       duration: 1200,     
//       delay: 100,          
//       easing: "ease-in-out",
//       once: false,         
//       mirror: true,      
//       offset: 100,        
//     });

//     AOS.refresh();
//   }, []);

//   return (
//     <ReactLenis root>
//       <Subnavbar />   
//        <RunningGif />
//       <ScrollToTop />   
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about-us" element={<AboutUs />} />
//            <Route path="/about-us/:slug" element={<About />} />
//           <Route path="/business/:slug" element={<Business />} />
//            <Route path="/government" element={<Governments />} />
//            <Route path="/governments/sectors" element={<Sectors />} />
//            <Route path="/governments/whoiswho" element={<WhoIsWho/>} />
//            <Route path="/services/what-to-buy" element={<WhatToBuy/>} />
//            <Route path="/services/health-welfare" element={<HealthandWelfare />} />
//            <Route path="/contact-us" element={<Contact />} />
//         </Routes>
    

//       <Footer />
//      </ReactLenis>
//   );
// }

// export default App;


import { Routes, Route } from "react-router-dom";
import Footer from "./Head-Foot/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Business from './Pages/Business';
import Subnavbar from "./Head-Foot/Subnavbar";
import Governments from "./Pages/Governments"; 
import Sectors from './Components/GovernmentComponent/Sectors';
import WhoIsWho from "./Components/GovernmentComponent/WhoIsWho";
import WhatToBuy from "./Components/ServiceComponent/WhatToBuy";
import HealthandWelfare from './Components/ServiceComponent/HealthandWelfare';
import Contact from './Pages/Contact';
import ScrollToTop from "./Components/Scrolltotop";
import RunningGif from "./Components/RunningGif";
import AboutUs from "./Components/AboutUs";
import { ReactLenis } from "lenis/react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import Canonical from "./Components/Canonical";

/* ===========================
   Define routes at top level
   =========================== */

export const routes = [
  { path: "/", component: Home },
  { path: "/about-us", component: AboutUs },
  { path: "/about-us/:slug", component: About },
  { path: "/business/:slug", component: Business },
  { path: "/government", component: Governments },
  { path: "/governments/sectors", component: Sectors },
  { path: "/governments/whoiswho", component: WhoIsWho },
  { path: "/services/what-to-buy", component: WhatToBuy },
  { path: "/services/health-welfare", component: HealthandWelfare },
  { path: "/contact-us", component: Contact },
];

function App() {

  useEffect(() => {
    AOS.init({
      duration: 1200,
      delay: 100,
      easing: "ease-in-out",
      once: false,
      mirror: true,
      offset: 100,
    });

    AOS.refresh();
  }, []);

  return (
    <ReactLenis root>
      <Subnavbar />
      <RunningGif />
      <ScrollToTop />
      <Canonical />
      <Routes>
        {/* Dynamically create routes */}
        {routes.map((route, index) => (
          <Route
            key={index}
            path={route.path}
            element={<route.component />}
          />
        ))}
      </Routes>

      <Footer />
    </ReactLenis>
  );
}

export default App;