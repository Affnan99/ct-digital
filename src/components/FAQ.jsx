import React, { useState } from "react";
import faqData from "../data/faqData";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section id="faq" className="px-4 py-16 flex justify-center">
      {/* Center the whole FAQ block */}
      <div className="max-w-3xl w-full text-left">
        <h3 className="text-2xl font-bold mb-8 text-center">
          Frequently asked questions
        </h3>
        {faqData.map((faq, index) => (
          <div key={index} className="border-b py-4">
            <button
              className="w-full text-left font-semibold"
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
            </button>
            {activeIndex === index && (
              <p className="mt-2 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
