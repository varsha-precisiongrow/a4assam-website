export default function NewsCard({ title, desc, img, date, readMoreLink }) {
  // 🔹 safely split API date
  const [monthDay, year] = date?.split(", ") || [];

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:-translate-y-2 transition-all duration-300">
      
      <div className="relative">
        <img src={img} alt={title} className="h-56 w-full object-cover" />

        {/* DATE BADGE */}
        <div className="absolute -bottom-8 right-4 bg-green-900 text-white px-3 py-2 rounded-lg text-center leading-tight shadow-lg border-b-2 border-lime-400">
          <span className="block text-xs font-medium uppercase tracking-wide">
            {monthDay}
          </span>
          <span className="block text-lg font-bold leading-none">
            {year}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-semibold text-lg mb-2 text-gray-800 pt-8">
          {title}
        </h3>
        <p className="text-sm text-gray-600">{desc}</p>

      
        <a
          href={readMoreLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 text-green-700 font-medium text-sm hover:underline inline-block"
        >
          Read More →
        </a>
      </div>
    </div>
  );
}
