import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { trackWhatsAppConversion } from "../utils/googleAds";
import { useCityContext } from "../hooks/useCityContext";
import { services } from "../data/siteData";
import SEO from "../components/seo/SEO";

import {
  FaHome,
  FaBuilding,
  FaWater,
  FaCouch,
  FaPaintBrush,
  FaWrench,
  FaBolt,
  FaBed,
  FaSolarPanel,
  FaFire,
  FaSnowflake,
  FaShieldAlt,
} from "react-icons/fa";

import { FaRug } from "react-icons/fa6";

// ✅ Slug ke mutabiq icon map (taake siteData.js clean rahe aur naye icons bhi support hon)
const SERVICE_ICONS = {
  "home-deep-cleaning": <FaHome />,
  "office-cleaning": <FaBuilding />,
  "sofa-cleaning": <FaCouch />,
  "mattress-cleaning": <FaBed />,
  "carpet-cleaning": <FaRug />,
  "water-tank-cleaning": <FaWater />,
  "solar-panel-cleaning": <FaSolarPanel />,
  "geyser-heater-repair": <FaFire />,
  "ac-fridge-repair": <FaSnowflake />,
  "waterproofing-heat-proofing": <FaShieldAlt />,
  painting: <FaPaintBrush />,
  plumbing: <FaWrench />,
  electrical: <FaBolt />,
};

/* =========================
      IMAGE SLIDER
========================= */

function ImageSlider({ images, service, city, basePath }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [images]);

  const targetPath = `${basePath}/service/${service.slug}`;

  return (
    <div className="relative overflow-hidden rounded-t-3xl h-44 group">
      <Link
        to={targetPath}
        aria-label={`View ${service.title} in ${city.name}`}
        className="block h-full"
      >
        <motion.div
          className="flex h-full"
          animate={{
            x: `-${index * 100}%`,
          }}
          transition={{
            duration: 0.7,
            ease: "easeInOut",
          }}
        >
          {images.map((img, i) => (
            <div key={i} className="w-full flex-shrink-0 relative">
              <img
                src={img}
                alt={`${service.title} in ${city.name}`}
                loading="lazy"
                className="w-full h-44 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>
          ))}
        </motion.div>
      </Link>

      <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full pointer-events-none shadow-sm">
        Before / After
      </div>
    </div>
  );
}

/* =========================
        SERVICES
========================= */

function ServicesPage() {
  const location = useLocation();

  // ✅ Universal City Context (Islamabad, Rawalpindi, Lahore, ya Twin Cities default)
  const { city, basePath } = useCityContext();

  // Check karta hai ke user dedicated /services page par hai (Home ke andar nahi)
  const isStandaloneServicesPage = location.pathname.endsWith("/services");

  const whatsappLink = (serviceTitle) =>
    `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(
      `Assalam-o-Alaikum Capital Cleaning & Maintenance, I want to book ${serviceTitle} service in ${city.name}.`,
    )}`;

  return (
    <>
      {/* ONLY render SEO when the page is explicitly on /services or /:citySlug/services */}
      {isStandaloneServicesPage && (
        <SEO
          title={`Our Services in ${city.name} | Capital Cleaning & Maintenance`}
          description={`Explore professional cleaning, geyser & AC repair, and roof waterproofing services in ${city.name} including home deep cleaning, sofa cleaning, water tank cleaning, painting, plumbing, and electrical services.`}
          keywords={`cleaning services ${city.name}, geyser repair ${city.name}, ac repair ${city.name}, waterproofing ${city.name}, deep cleaning, sofa cleaning, painting, plumbing`}
          url={`https://capitalcleaning.site${location.pathname}`}
        />
      )}

      <section className="py-16 md:py-20 bg-gradient-to-b from-[#EFF6FF] to-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block">
              What We Offer
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#111827]">
              Our Professional <span className="text-blue-600">Services</span>{" "}
              in {city.name}
            </h1>
            <div className="w-24 h-1.5 bg-blue-600 mx-auto mt-6 rounded-full"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, index) => {
              const targetPath = `${basePath}/service/${service.slug}`;
              const sliderImages =
                service.before && service.after
                  ? [service.before, service.after]
                  : [service.hero];

              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ delay: (index % 3) * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.15)] overflow-hidden border border-gray-50 transition-all duration-300 flex flex-col h-full group"
                >
                  {/* CLICKABLE SERVICE IMAGE */}
                  <ImageSlider
                    images={sliderImages}
                    service={service}
                    city={city}
                    basePath={basePath}
                  />

                  <div className="p-6 md:p-8 flex flex-col flex-grow text-center">
                    <div className="text-blue-600 text-4xl flex justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {SERVICE_ICONS[service.slug] || <FaHome />}
                    </div>

                    {/* SERVICE TITLE LINK */}
                    <h3 className="font-bold text-xl text-gray-900 mb-3">
                      <Link
                        to={targetPath}
                        className="hover:text-blue-600 transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                      {service.desc}
                    </p>

                    {/* WHATSAPP BOOKING */}
                    <div className="mt-6 flex flex-col gap-3">
                      <a
                        href={whatsappLink(service.title)}
                        onClick={trackWhatsAppConversion}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-blue-600 text-white font-semibold py-3.5 rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        Book Now 🚀
                      </a>

                      <Link
                        to={targetPath}
                        className="text-gray-500 text-sm font-medium hover:text-blue-600 transition-colors py-2"
                      >
                        View Details &rarr;
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* SERVICES PAGE INTERNAL LINK (Only show if rendered inside Home) */}
          {!isStandaloneServicesPage && (
            <div className="mt-16 text-center">
              <Link
                to={`${basePath}/services`}
                className="inline-flex items-center justify-center bg-white border-2 border-blue-600 text-blue-600 px-8 py-3.5 rounded-xl font-bold hover:bg-blue-600 hover:text-white hover:shadow-lg transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
