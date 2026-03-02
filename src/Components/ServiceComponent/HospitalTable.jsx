import { useEffect, useState } from "react";
import { cancerHospitals } from "../data/CancerHospitalData";


const HospitalTable = () => {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);

  // API logic inside component
  useEffect(() => {
    // simulate API delay
    const timer = setTimeout(() => {
      setHospitals(cancerHospitals);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <p className="text-center mt-10 text-lg font-semibold">
        Loading hospitals...
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-300 shadow-md rounded-lg mb-10">
        <thead className="bg-sky-200 text-lg">
          <tr>
            <th className="px-4 py-2 text-left">Hospital Name</th>
            <th className="px-4 py-2 text-left">City</th>
            <th className="px-4 py-2 text-left">Address</th>
            <th className="px-4 py-2 text-left">Phone</th>
            <th className="px-4 py-2 text-left">Beds</th>
          </tr>
        </thead>

        <tbody>
          {hospitals.map((hospital,index) => (
            <tr
              key={hospital.id}
              className={index % 2 === 0 ? "bg-white" : "bg-sky-50" }
            >
              <td className="px-4 py-3 font-medium">
                {hospital.name}
              </td>
              <td className="px-4 py-3">{hospital.city}</td>
              <td className="px-4 py-3">{hospital.address}</td>
              <td className="px-4 py-3">
                {hospital.phone || "N/A"}
              </td>
              <td className="px-4 py-2">
                {hospital.beds || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HospitalTable;
