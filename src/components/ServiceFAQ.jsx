import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function ServiceFAQ({ faqs = [], service, city }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  const cityLabel = !city || city.slug === "" ? "Pakistan" : city.name;

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <div className="mt-16 md:mt-20">
      <div className="text-center md:text-left mb-8 md:mb-10">
        <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-3">
          FAQs &amp; Service Guide
        </span>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          Frequently Asked Questions About{" "}
          <span className="text-blue-600">
            {service?.title || "Our Services"}
          </span>{" "}
          in {cityLabel}
        </h2>
        <div className="w-20 h-1 bg-blue-600 mt-4 mx-auto md:mx-0 rounded-full"></div>
      </div>

      {/* Pure CSS height transition so all answers remain in pre-rendered HTML for AI crawlers */}
      <div className="space-y-3.5">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`bg-white rounded-2xl border transition-all ${
                isOpen
                  ? "border-blue-600 shadow-md"
                  : "border-gray-100 shadow-sm hover:border-blue-300"
              }`}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 text-left font-bold text-gray-900 text-base md:text-lg focus:outline-none"
                >
                  <span>{item.question}</span>
                  <FaChevronDown
                    className={`w-4 h-4 shrink-0 text-blue-600 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </h3>

              <div
                className={`grid transition-all duration-200 ease-in-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 md:px-6 pb-5 pt-2 text-sm md:text-base text-gray-600 leading-relaxed border-t border-gray-100">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
