import React from "react";

function ServiceSection({ icon, title, text, buttonText, reverse }) {
  return (
    <div
      className={`flex flex-col md:flex-row ${
        reverse ? "md:flex-row-reverse" : ""
      } items-center gap-8 px-6 py-12 max-w-6xl mx-auto`}
    >
      {/* Image */}
      <div className="flex-1 flex justify-center">
        <img src={icon} alt={title} className="w-64 h-auto" />
      </div>

      {/* Text (always left-aligned) */}
      <div className="flex-1 text-left">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        <p className="mb-6">{text}</p>
        <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default ServiceSection;
