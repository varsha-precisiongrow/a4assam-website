
// import { Routes, Route } from "react-router-dom";
// import Footer from "./Head-Foot/Footer";
// import Home from "./Pages/Home";
// import About from "./Pages/About";
// import Business from './Pages/Business';
// import Subnavbar from "./Head-Foot/Subnavbar"; 
// import Sectors from './Components/GovernmentComponent/Sectors';
// import WhoIsWho from "./Components/GovernmentComponent/WhoIsWho";
// import WhatToBuy from "./Components/ServiceComponent/WhatToBuy";
// import HealthandWelfare from './Components/ServiceComponent/HealthandWelfare';
// import Contact from './Pages/Contact';
// import ScrollToTop from "./Components/Scrolltotop";
// import RunningGif from "./Components/RunningGif";
// import AboutUs from "./Components/AboutUs";
// import { ReactLenis } from "lenis/react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import { useEffect } from "react";
// import Canonical from "./Components/Canonical";

// /* ===========================
//    Define routes at top level
//    =========================== */

// export const routes = [
//   { path: "/", component: Home },
//   { path: "/about-us", component: AboutUs },
//   { path: "/about-us/:slug", component: About },
//   { path: "/business/:slug", component: Business },
//   { path: "/governments/sectors", component: Sectors },
//   { path: "/governments/whoiswho", component: WhoIsWho },
//   { path: "/services/what-to-buy", component: WhatToBuy },
//   { path: "/services/health-welfare", component: HealthandWelfare },
//   { path: "/contact-us", component: Contact },
// ];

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
//       <RunningGif />
//       <ScrollToTop />
//       <Canonical />
//       <Routes>
//         {/* Dynamically create routes */}
//         {routes.map((route, index) => (
//           <Route
//             key={index}
//             path={route.path}
//             element={<route.component />}
//           />
//         ))}
//       </Routes>

//       <Footer />
//     </ReactLenis>
//   );
// }

// export default App;

// import { Routes, Route } from "react-router-dom";
// import { lazy, Suspense, useEffect } from "react";

// import Footer from "./Head-Foot/Footer";
// import Subnavbar from "./Head-Foot/Subnavbar";
// import ScrollToTop from "./Components/Scrolltotop";
// import RunningGif from "./Components/RunningGif";
// import { ReactLenis } from "lenis/react";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import Canonical from "./Components/Canonical";

// /* ===========================
//    Lazy Load Pages
//    =========================== */

// const Home = lazy(() => import("./Pages/Home"));
// const About = lazy(() => import("./Pages/About"));
// const Business = lazy(() => import("./Pages/Business"));
// const Sectors = lazy(() =>
//   import("./Components/GovernmentComponent/Sectors")
// );
// const WhoIsWho = lazy(() =>
//   import("./Components/GovernmentComponent/WhoIsWho")
// );
// const WhatToBuy = lazy(() =>
//   import("./Components/ServiceComponent/WhatToBuy")
// );
// const HealthandWelfare = lazy(() =>
//   import("./Components/ServiceComponent/HealthandWelfare")
// );
// const Contact = lazy(() => import("./Pages/Contact"));
// const AboutUs = lazy(() => import("./Components/AboutUs"));
// const NotFound = lazy(() => import("./Components/NotFound"));
// /* ===========================
//    Routes
//    =========================== */

// const routes = [
//   { path: "/", component: Home },
//   { path: "/about-us", component: AboutUs },
//   { path: "/about-us/:slug", component: About },
//   { path: "/business/:slug", component: Business },
//   { path: "/governments/sectors", component: Sectors },
//   { path: "/governments/whoiswho", component: WhoIsWho },
//   { path: "/services/what-to-buy", component: WhatToBuy },
//   { path: "/services/health-welfare", component: HealthandWelfare },
//   { path: "/contact-us", component: Contact },
//   { Route: "*" , component: NotFound }
// ];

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
//       <RunningGif />
//       <ScrollToTop />
//       <Canonical />

//       <Suspense
//         fallback={
//           <div className="flex justify-center items-center h-screen text-xl font-semibold">
//             Loading...
//           </div>
//         }
//       >
//         <Routes>
//           {routes.map((route, index) => (
//             <Route
//               key={index}
//               path={route.path}
//               element={<route.component />}
//             />
//           ))}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </Suspense>

//       <Footer />
//     </ReactLenis>
//   );
// }

// export default App;
import { Routes, Route } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";

import Footer from "./Head-Foot/Footer";
import Subnavbar from "./Head-Foot/Subnavbar";
import ScrollToTop from "./Components/Scrolltotop";
import RunningGif from "./Components/RunningGif";
import { ReactLenis } from "lenis/react";
import AOS from "aos";
import "aos/dist/aos.css";

import Canonical from "./Components/Canonical";
import SchemaInjector from "./Components/SchemaMarkup/SchemaInjector";

/* ===========================
   Lazy Load Pages
=========================== */

const Home = lazy(() => import("./Pages/Home"));
const About = lazy(() => import("./Pages/About"));
const Business = lazy(() => import("./Pages/Business"));

const Sectors = lazy(() =>
  import("./Components/GovernmentComponent/Sectors")
);

const WhoIsWho = lazy(() =>
  import("./Components/GovernmentComponent/WhoIsWho")
);

const WhatToBuy = lazy(() =>
  import("./Components/ServiceComponent/WhatToBuy")
);

const HealthandWelfare = lazy(() =>
  import("./Components/ServiceComponent/HealthandWelfare")
);

const Contact = lazy(() => import("./Pages/Contact"));

const AboutUs = lazy(() => import("./Components/AboutUs"));

const NotFound = lazy(() => import("./Components/NotFound"));

/* ===========================
   Routes
=========================== */

const routes = [
  { path: "/", component: Home },

  { path: "/about-us", component: AboutUs },

  { path: "/about-us/:slug", component: About },

  { path: "/business/:slug", component: Business },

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

      <SchemaInjector />

      <Suspense
        fallback={
          <div className="flex justify-center items-center h-screen text-xl font-semibold">
            Loading...
          </div>
        }
      >

        <Routes>

          {routes.map((route, index) => (

            <Route
              key={index}
              path={route.path}
              element={<route.component />}
            />

          ))}

          <Route path="*" element={<NotFound />} />

        </Routes>

      </Suspense>

      <Footer />

    </ReactLenis>
  );
}

export default App;