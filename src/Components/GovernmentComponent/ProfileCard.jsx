
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

export default function ProfileCard({ person, reverse }) {
  if (!person) return null;

  const aboutList = Array.isArray(person.about)
    ? person.about
    : [person.about];

  return (
    <div className="glow-border py-10">
      {/* CARD */}
      <div
        className={` glow-content flex flex-col md:flex-row  ${reverse ? "md:flex-row-reverse" : ""} gap-10 items-start border rounded-lg  p-6 shadow-xl
          bg-white hover:bg-blue-50 transform hover:scale-105  transition-all duration-300 ease-in-out `} >
        {/* IMAGE */}
        <div className="md:w-[300px] w-full">
          <img src={person.image} alt={person.name} className="w-full h-full rounded-lg object-cover" data-aos="zoom-in"/>
        </div>

        {/* CONTENT */}
        <div className="flex-1">
          <h2 className="text-3xl font-semibold text-sky-900 my-2" data-aos="fade-left">
            {person.designation}
          </h2>

          <h6 className="text-lg font-bold text-sky-700 mb-1"data-aos="fade-right">
            {person.name}
          </h6>
           <div className="h-[1.5px] w-[20%] bg-gradient-to-r from-sky-400 via-sky-600 to-sky-900 rounded-full mb-6" data-aos="fade-right"></div>

          {/* ABOUT */}
          <div className="space-y-2 text-gray-600" data-aos="fade-down">
            {aboutList.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          {/* CONTACT */}
          {person.contact && (
            <div className="mt-4 text-sm text-gray-700 space-y-2">
              <p className="flex items-center gap-4"data-aos="fade-up" data-aos-duration="400">
                <FaMapMarkerAlt className="text-lime-700" />
                <span>{person.contact.address}</span>
              </p>
              <p className="flex items-center gap-4" data-aos="fade-up"    data-aos-duration="800">
                <FaPhone className="text-lime-700" />
                <span>{person.contact.phone}</span>
              </p>
              <p className="flex items-center gap-4" data-aos="fade-up"    data-aos-duration="1200">
                <FaEnvelope className="text-lime-700" />
                <span>{person.contact.email}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
