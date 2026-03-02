import { NavLink } from "react-router-dom";

export default function Breadcrumb({ items }) {
  return (
    <div className="w-full  py-4">
      <div className="max-w-7xl mx-auto px-4">
        <nav className="flex items-center text-lg uppercase text-gray-600 gap-4">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-2 ">
              {item.path ? (
                <NavLink
                  to={item.path}
                  className="hover:text-orange-600 font-medium mt-1"
                >
                  {item.label}
                </NavLink>
              ) : (
                <span className="text-gray-900 font-bold text-xl">
                  {item.label}
                </span>
              )}

              {index !== items.length - 1 && (
                <span className="text-gray-900 text-2xl">›</span>
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
