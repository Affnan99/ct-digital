import React from "react";

export default function GradientBox() {
  return (
    <div className="p-8 max-w-xl">
      {/* Gradient background */}
      <div className="bg-gradient-to-r from-green-400 to-blue-500 p-8 rounded-lg shadow-lg">
        <h2 className="text-white text-2xl font-bold leading-snug mb-6">
          We Crush Your Competitors, Goals, And Sales Records – Without The B.S.
        </h2>
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded transition duration-300">
          GET FREE CONSULTATION
        </button>
      </div>
    </div>
  );
}
