import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaStar,
  FaCheckCircle,
  FaShieldAlt,
  FaArrowRight,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { useCityContext } from "../hooks/useCityContext";
import {
  trackWhatsAppConversion,
  trackCallConversion,
} from "../utils/googleAds";

function Hero() {
  // ✅ Universal City Context (Islamabad, Rawalpindi, Lahore, ya Twin Cities default)
  const { city, basePath } = useCityContext();

  const slides = useMemo(
    () => [
      {
        slug: "home-deep-cleaning",
        category: "Deep Cleaning",
        title: "Home Deep Cleaning",
        desc: "Complete house, villa & kitchen deep sanitization with modern equipment.",
        image: "/images/house-cleaning-a-final.jpg",
      },
      {
        slug: "geyser-heater-repair",
        category: "Winter Special",
        title: "Geyser & Heater Repair",
        desc: "Instant gas & electric geyser repair, thermostat fix & installation at doorstep.",
        image: "/images/geyser-repair-after.webp",
      },
      {
        slug: "ac-fridge-repair",
        category: "HVAC & Cooling",
        title: "Inverter AC & Fridge Repair",
        desc: "Master AC service, R410a/R22 gas refilling, installation & fridge repair.",
        image: "/images/ac-repair-after.webp",
      },
      {
        slug: "waterproofing-heat-proofing",
        category: "Seepage Solution",
        title: "Roof & Tank Waterproofing",
        desc: "Permanent roof leakage chemical treatment, tank sealing & heat proofing.",
        image: "/images/waterproofing-after.webp",
      },
      {
        slug: "sofa-cleaning",
        category: "Upholstery Care",
        title: "Sofa & Carpet Cleaning",
        desc: "Deep foam shampooing & stain extraction for sofas, carpets & mattresses.",
        image: "/images/sofa-after.webp",
      },
      {
        slug: "water-tank-cleaning",
        category: "Hygienic Water",
        title: "Water Tank Cleaning",
        desc: "6-stage underground & overhead water tank sludge removal & sanitization.",
        image: "/images/water-tank-after.webp",
      },
      {
        slug: "solar-panel-cleaning",
        category: "Solar Efficiency",
        title: "Solar Panel Cleaning",
        desc: "Scratch-free soft water washing to boost solar power generation.",
        image: "/images/solar-panel-cleaning-after.webp",
      },
    ],
    [],
  );

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const whatsappUrl = `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(
    `Assalam-o-Alaikum Capital Cleaning & Maintenance, I want to book a service in ${city.name}.`,
  )}`;

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#F0F7FF] via-white to-[#E0EEFF] py-10 md:py-16 lg:py-20 border-b border-blue-100">
      {/* Subtle Decorative Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ==========================================
              LEFT COLUMN: HIGH-CONVERTING HERO COPY & CTAs
          ========================================== */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            {/* Dynamic City & Trust Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-600/10 border border-blue-200 px-4 py-1.5 text-xs md:text-sm font-bold text-blue-700 mb-5">
              <FaMapMarkerAlt className="text-blue-600" />
              <span>Trusted Home & Commercial Services in {city.name}</span>
            </div>

            {/* Main SEO H1 Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-[1.15] tracking-tight">
              Expert{" "}
              <span className="bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] bg-clip-text text-transparent">
                Cleaning, Repair
              </span>{" "}
              & Waterproofing in{" "}
              <span className="underline decoration-blue-500/40 decoration-4 underline-offset-4">
                {city.name}
              </span>
            </h1>

            {/* Clear Value Proposition */}
            <p className="mt-5 text-base md:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
              From <strong>Home Deep, Sofa & Water Tank Cleaning</strong> to{" "}
              <strong>Geyser/AC Repair</strong> and{" "}
              <strong>Roof Waterproofing</strong> — verified professionals at
              your doorstep in {city.name}.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackWhatsAppConversion}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-green-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-green-600/25 hover:bg-green-700 hover:-translate-y-0.5 transition-all duration-200"
              >
                <FaWhatsapp className="text-xl" />
                Book on WhatsApp
              </a>

              <a
                href={`tel:${city.phone.replace(/[^0-9+]/g, "")}`}
                onClick={trackCallConversion}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1D4ED8] px-7 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-800 hover:-translate-y-0.5 transition-all duration-200"
              >
                <FaPhoneAlt className="text-base" />
                Call {city.phone}
              </a>
            </div>

            {/* Trust Metrics Bar */}
            <div className="mt-8 pt-6 border-t border-blue-100 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex items-start gap-2">
                <FaStar className="text-amber-400 text-lg mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-extrabold text-gray-900">
                    5.0 Rating
                  </p>
                  <p className="text-xs text-gray-500">Google Verified</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaShieldAlt className="text-blue-600 text-lg mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-extrabold text-gray-900">
                    Trained Staff
                  </p>
                  <p className="text-xs text-gray-500">Safe & Reliable</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaCheckCircle className="text-green-600 text-lg mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-extrabold text-gray-900">
                    Same-Day
                  </p>
                  <p className="text-xs text-gray-500">Fast Dispatch</p>
                </div>
              </div>
            </div>

            {/* Top Covered Sectors / Areas Preview */}
            {Array.isArray(city.areas) && city.areas.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-1.5">
                <span className="text-xs font-semibold text-gray-500 mr-1">
                  Popular Areas:
                </span>
                {city.areas.slice(0, 5).map((area, idx) => (
                  <span
                    key={idx}
                    className="rounded-md bg-white border border-gray-200 px-2.5 py-0.5 text-[11px] font-medium text-gray-700 shadow-2xs"
                  >
                    {area}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* ==========================================
              RIGHT COLUMN: PRO SERVICE SHOWCASE SLIDER
          ========================================== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-900">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="relative"
                >
                  <img
                    src={slides[current].image}
                    alt={`${slides[current].title} in ${city.name}`}
                    fetchPriority={current === 0 ? "high" : "auto"}
                    className="block h-[330px] sm:h-[420px] lg:h-[460px] w-full object-cover"
                  />

                  {/* Rich Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/35 to-transparent" />

                  {/* Top Left Service Category Pill */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full bg-blue-600/95 backdrop-blur-md px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
                      {slides[current].category}
                    </span>
                    <span className="rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-gray-900 shadow-md">
                      {city.shortName}
                    </span>
                  </div>

                  {/* Bottom Slide Info & Direct Service Link */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 pb-12 sm:p-7 sm:pb-14 text-left">
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">
                      {slides[current].title}
                    </h2>

                    <p className="mt-1.5 text-sm text-gray-200 line-clamp-2 max-w-md">
                      {slides[current].desc}
                    </p>

                    <Link
                      to={`${basePath}/service/${slides[current].slug}`}
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/95 px-4 py-2 text-xs sm:text-sm font-bold text-blue-700 shadow hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      View {slides[current].title}
                      <FaArrowRight className="text-xs" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Previous Button */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous service"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-gray-900 shadow-lg transition hover:bg-blue-600 hover:text-white cursor-pointer"
              >
                ❮
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next service"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-gray-900 shadow-lg transition hover:bg-blue-600 hover:text-white cursor-pointer"
              >
                ❯
              </button>

              {/* Slider Dots */}
              <div className="absolute bottom-4 left-5 sm:left-7 flex items-center gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.slug}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Show ${slide.title}`}
                    aria-current={current === index ? "true" : undefined}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      current === index
                        ? "w-8 bg-blue-500"
                        : "w-2 bg-white/60 hover:bg-white"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
