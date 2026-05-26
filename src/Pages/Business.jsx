
import { Helmet } from "react-helmet-async";
import { useParams, NavLink } from "react-router-dom";
import BusinessData from "../Components/data/BusinessData";

export default function Business() {
  const { slug } = useParams();
  const data = BusinessData[slug];

  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">Page Not Found</h2>
        <NavLink to="/" className="text-blue-600 underline mt-4 inline-block">
          Go Home
        </NavLink>
      </div>
    );
  }

  return (
    <>
        <Helmet>
          <title>Bamboo in Assam | Crafts & Business Opportunities</title>
          <meta name="description" content="Explore Assam’s bamboo industry, traditional crafts, furniture, and eco-friendly products. Boost business and sustainable livelihoods." />
           <link rel="canonical" href="https://a4assam.com/business/bamboo" />
        </Helmet>
     
    <section>

      {/* Decorative Images */}
      <img
        src="https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-srv-img2.png"
        className="absolute w-52 hidden xl:block"
        alt="decorative1"
        data-aos="fade-right"
        data-aos-duration="1200"
        data-aos-once="true"
      />

      <img
        src="https://greenola.casethemes.net/wp-content/uploads/2025/04/home-3-srv-img2.png"
        className="absolute w-52 scale-x-[-1] right-0 hidden xl:block"
        alt="decorative"
        data-aos="fade-left"
        data-aos-duration="1200"
        data-aos-once="true"
      />

      {/* BREADCRUMB */}
      <div
        className="max-w-7xl mx-auto px-4 pt-28 text-xl text-gray-600"
        data-aos="fade-down"
        data-aos-duration="1000"
        data-aos-once="true"
      >
        <NavLink to="/" className="hover:text-black">Home</NavLink> /{" "}
        <NavLink to="/business" className="hover:text-black">Business</NavLink> /{" "}
        <span className="text-black font-semibold">{data.title}</span>
      </div>

      {/* MAIN CONTENT */}
      <div className="container mx-auto px-4 pb-12">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* LEFT CONTENT */}
          <div
            className="w-full lg:w-[70%] p-6 md:p-10"
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-once="true"
          >

            {/* HEADING */}
            <h1
              className="text-3xl md:text-4xl font-bold text-blue-900 mb-6"
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-duration="1000"
              data-aos-once="true"
            >
              {data.title}
            </h1>

            <div
              className="h-1 w-full bg-sky-400 mb-8"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="800"
              data-aos-once="true"
            ></div>

            {/* TOP PARAGRAPHS */}
            <div className="space-y-5 text-gray-700 leading-relaxed mb-10 text-justify">
              {data.topContent?.map((para, idx) => (
                <p
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={300 + idx * 100}
                  data-aos-duration="900"
                  data-aos-once="true"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* IMAGES */}
            {data?.images?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {data.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`${data.title} ${index + 1}`}
                    className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
                    data-aos="zoom-in"
                    data-aos-delay={index * 150}
                    data-aos-duration="1000"
                    data-aos-once="true"
                  />
                ))}
              </div>
            )}

            {/* BOTTOM PARAGRAPHS */}
            <div className="space-y-5 text-gray-700 leading-relaxed text-justify">
              {data.bottomContent?.map((para, idx) => (
                <p
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 120}
                  data-aos-duration="900"
                  data-aos-once="true"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* BULLET POINTS */}
            {data?.bulletPoints?.length > 0 && (
              <div
                className="mt-10"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-once="true"
              >
                <h6 className="text-xl font-semibold text-blue-900 mb-4">
                  Key Focus Areas
                </h6>

                <ul className="list-disc list-inside space-y-3 text-lg pl-4">
                  {data.bulletPoints.map((item, index) => (
                    <li
                      key={index}
                      data-aos="fade-up"
                      data-aos-delay={index * 100}
                      data-aos-duration="800"
                      data-aos-once="true"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* SECTIONS */}
            {data?.sections?.length > 0 && (
              <div className="mt-12 space-y-10">
                {data.sections.map((item, index) => (
                  <div
                    key={item.id}
                    data-aos="fade-up"
                    data-aos-delay={index * 150}
                    data-aos-duration="1000"
                    data-aos-once="true"
                  >
                    <h3 className="text-xl font-semibold text-blue-900 mb-3">
                      {item.heading}
                    </h3>

                    {item.content && (
                      <p className="text-gray-700 leading-relaxed mb-4 text-justify">
                        {item.content}
                      </p>
                    )}

                    {item.bulletPoints?.length > 0 && (
                      <ul className="list-disc list-inside space-y-3 pl-4 text-gray-700">
                        {item.bulletPoints.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDEBAR */}
          <aside
            className="w-full lg:w-[30%] space-y-6"
            data-aos="fade-left"
            data-aos-duration="1000"
            data-aos-once="true"
          >
            <div className="p-6">
              <h3 className="text-2xl font-bold text-blue-900 mb-8">
                EODB Assam
              </h3>

              <div className="h-1 w-full bg-sky-400 mb-4"></div>

              <img
                src="https://assam.gov.in/themes/swf/images/bg-img/business-menu-list-image.jpeg"
                alt="Ease of Doing Business Assam"
                className="w-full h-auto object-cover rounded-md mb-4"
                data-aos="zoom-in"
                data-aos-duration="1000"
                data-aos-once="true"
              />

               <p className="text-sm text-gray-600 mb-3">
                Assam has taken significant steps to create a business-friendly environment by simplifying procedures and improving administrative efficiency. The Government of Assam focuses on reducing regulatory complexities and ensuring that entrepreneurs and investors can start and operate businesses with minimal delays. These reforms aim to promote economic growth, attract investment, and generate employment across the state.
               </p>

               <p className="text-sm text-gray-600 mb-3">
               To support entrepreneurs, Assam has introduced digital platforms that provide single-window clearances for approvals, registrations, and licenses. These online systems allow businesses to submit applications, track progress, and receive approvals transparently, eliminating the need for multiple physical visits to government offices. This digital approach has improved accountability and reduced processing time.
               </p>
            </div>
          </aside>

        </div>
      </div>
    </section>
    </>
  );
}
