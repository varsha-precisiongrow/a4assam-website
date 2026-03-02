
import BoardsTable from "./BoardsTable";
import Breadcrumb from "../Breadcrumb";
import {corporateData } from "../data/GovernerData";
import bgImage from "../../assets/bg-img/leaf_border.webp";
import { Helmet } from "react-helmet-async";

export default function Sectors() {
  return (
    <>

        <Helmet>
          <title>Assam Govt Sectors & Departments</title>
          <meta name="description" content="Explore key government sectors and departments in Assam. Learn how each sector works and contributes to state governance" />
           <link rel="canonical" href="https://a4assam.com/governments/sectors" />
        </Helmet>

     <div className=" relative w-full min-h-screen" style={{backgroundImage: `url(${bgImage})` }}>
    <section className="pt-28 text-left">
      <Breadcrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Government", path: "/governments/sectors" },         
        ].filter(Boolean)}
      />
    </section>
{/* ----------------------------------------------------------------------------------------------------------------------------------- */}

    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 h-[650px] max-w-7xl mx-auto px-4 mb-10">
   
      {/* LEFT – TABLE */}
      <div className="md:col-span-2 overflow-hidden  rounded-md pb-20">
         <h1 className="text-2xl font-bold mb-3 text-blue-900 " data-aos="fade-right">Boards</h1>
        <div className="h-1 w-full bg-sky-400 mb-4" data-aos="fade-right"></div>
       <BoardsTable />
      </div>

  
       {/* RIGHT SIDE – FIXED ABOUT ASSAM */}
          <div className="md:col-span-1 relative px-2"> 
            <h3 className="text-2xl font-bold mb-3 text-blue-900" data-aos="fade-left">Assam Secretariat</h3>
            <div className="h-1 w-full bg-sky-400 mb-4"></div>

            <img
              src="https://assam.gov.in/themes/swf/images/bg-img/government-menu-list-image.jpeg"
              alt="Kamakhya Temple" className="w-96 rounded mb-4"data-aos="zoom-out"    />

            <p className="text-gray-700 text-sm leading-6 mb-2" data-aos="fade-left">
           The Assam Secretariat building is located in Dispur along with the Assam Assembly House, MLA Hostels, and the State Emergency Operations Centre. The Assam Secretariat Complex has been renamed as 'Janata Bhawan' by the state government vide notification on the 25th of January, 2017. All the departments of the Government of Assam have their headquarters in the Assam Secretariat complex.
            </p>            
          </div>
    </div>
{/* ----------------------------------------------------------------------------------------------------------------------------------- */}
     <section className=" overflow-x-auto max-w-7xl mx-auto px-4 py-6">
    <h4 className="text-2xl font-bold mb-3 text-blue-900" data-aos="fade-down"> Corporations with Offices in Assam</h4>
        <div className="h-1 w-full bg-sky-400 mb-4" data-aos="fade-right"></div>
    <p className="mb-4" data-aos="fade-up">Assam Corporations represent major public sector and government-owned enterprises operating within the state. These corporations play a vital role in sectors such as energy, oil & gas, infrastructure, and public utilities. With head offices across India and regional offices in Assam, they contribute significantly to economic development, employment, and regional growth. Their presence strengthens Assam’s industrial and administrative framework.</p>
      <table className="min-w-full border border-gray-300 text-base md:text-lg">
        <thead className="bg-sky-200 text-xl">
          <tr>
            <th className="border px-4 py-2 text-left">
              Name of Corporation
            </th>
            <th className="border px-4 py-2 text-left">
              Head Office Address
            </th>
            <th className="border px-4 py-2 text-left">
              Office in Assam
            </th>
          </tr>
        </thead>
        <tbody>
          {corporateData.map((item, index) => (
            <tr
              key={item.id}
              className={index % 2 === 0 ? "bg-white" : "bg-sky-100"}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              data-aos-duration="800"
              data-aos-once="true"
            >
              <td className="border px-4 py-2 font-medium">
                {item.name}
              </td>
              <td className="border px-4 py-2">
                {item.headOffice}
              </td>
              <td className="border px-4 py-2">
                {item.assamOffice}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </section>
    </div>
    </>
  );
}
