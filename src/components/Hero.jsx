import React from "react";

export default function Hero() {
  return (
    <section
      className="w-full h-[700px] flex flex-col justify-center items-start px-20 text-white relative"
      style={{
        backgroundImage: "url('/images/hero-bg.png')", // ✅ Boat image
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ✅ GradientBox content with adjusted vertical position */}
      <div className="bg-gradient-to-r from-green-400 to-blue-500 p-8 rounded-lg shadow-lg max-w-xl mt-12">
        <h2 className="text-white text-2xl font-bold leading-snug mb-6">
          We Crush Your Competitors, Goals, And Sales Records – Without The B.S.
        </h2>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded transition duration-300">
          GET FREE CONSULTATION
        </button>
      </div>
    </section>
  );
}
