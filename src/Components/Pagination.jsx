// Pagination.jsx
import React from "react";

export default function Pagination({ slidesLength, active, setActive }) {
  return (
    <div className="absolute bottom-4 z-30 w-full flex justify-center items-center">
      {/* Left arrow */}
      <button
        onClick={() => setActive((prev) => (prev - 1 + slidesLength) % slidesLength)}
        className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition "
        aria-label="Previous Slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Pagination dots */}
      <div className="flex gap-3">
        {[...Array(slidesLength)].map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            className={`w-3 h-3 rounded-full transition ${
              active === idx ? "bg-green-800 scale-125" : "bg-gray-300"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Right arrow */}
      <button
        onClick={() => setActive((prev) => (prev + 1) % slidesLength)}
        className="w-8 h-8 rounded-full border border-gray-400 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition"
        aria-label="Next Slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
