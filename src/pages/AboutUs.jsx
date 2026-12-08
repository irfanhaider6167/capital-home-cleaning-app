import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { trackWhatsAppConversion } from "../utils/googleAds";
import { useCityContext } from "../hooks/useCityContext";
import { services } from "../data/siteData";
import SEO from "../components/seo/SEO";

const AboutUs = () => {
  const { city, basePath } = useCityContext();

  const whatsappLink = `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(
    `Assalam-o-Alaikum Capital Cleaning & Maintenance, I want to book a service in ${city.name}.`,
  )}`;

  const areasText = Array.isArray(city.areas)
    ? city.areas.join(", ")
    : city.areas;

  return (
    <>
      <SEO
        title={`About Capital Cleaning & Maintenance | ${city.name}`}
        description={`Learn about Capital Cleaning & Maintenance. We provide professional cleaning, geyser & AC repair, and roof waterproofing services in ${city.name}, covering ${areasText}.`}
        keywords={`About Capital Cleaning, cleaning company ${city.name}, geyser repair ${city.name}, ac repair ${city.name}, waterproofing ${city.name}, sofa cleaning ${city.name}, home deep cleaning ${city.name}`}
      />

      <div className="min-h-screen bg-[#F9FBFF] px-4 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#111827]">
            About{" "}
            <span className="text-[#1D4ED8]">
              Capital Cleaning & Maintenance
            </span>
          </h1>

          <p className="text-gray-600 mt-5 text-lg leading-relaxed">
            Professional Cleaning, Repair & Waterproofing Services in{" "}
            {city.name}. We provide reliable doorstep solutions for homes,
            apartments, offices, and commercial properties.
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto bg-white shadow-lg rounded-3xl p-8 md:p-12 border border-gray-100"
        >
          {/* Who We Are */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-3xl font-bold text-[#111827] mb-5">
              Who We Are
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Capital Cleaning & Maintenance is a trusted residential and
              commercial service company serving {city.name}. We deliver
              complete cleaning, appliance repair, and property maintenance
              solutions under one roof.
              <br />
              <br />
              Our cleaning division covers home deep cleaning, office cleaning,
              sofa cleaning, carpet cleaning, mattress cleaning, water tank
              cleaning, and solar panel cleaning using modern equipment and
              eco-friendly solutions.
              <br />
              <br />
              Our maintenance and repair division provides expert{" "}
              <strong>Geyser & Heater Repair</strong>,{" "}
              <strong>Inverter AC & Refrigerator Repair</strong>,{" "}
              <strong>Roof & Tank Waterproofing / Heat Proofing</strong>, as
              well as painting, plumbing, and electrical services.
              <br />
              <br />
              We proudly serve customers across major locations in{" "}
              <strong>{city.name}</strong>, including {areasText}, and
              surrounding areas.
            </p>
          </motion.div>

          {/* Services — Pulled directly from src/data/siteData.js */}
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-[#111827] mb-5">
              Our Services in {city.name}
            </h2>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`${basePath}/service/${service.slug}`}
                  className="group bg-[#F3F6FF] p-4 rounded-xl text-gray-700 shadow-sm border border-transparent hover:border-blue-200 hover:bg-blue-50 hover:shadow-md transition-all duration-300 flex items-center justify-between gap-3"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✔</span>
                    <span className="group-hover:text-[#1D4ED8] group-hover:font-semibold transition">
                      {service.title}
                    </span>
                  </span>

                  <span className="text-[#1D4ED8] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[#F3F6FF] p-6 rounded-2xl shadow-sm border border-transparent hover:border-blue-200 transition-colors"
            >
              <h3 className="text-xl font-bold text-[#1D4ED8] mb-3">
                Our Mission
              </h3>
              <p className="text-gray-600">
                To provide reliable, high-quality, and affordable cleaning,
                repair, and waterproofing solutions across {city.name} while
                ensuring complete customer satisfaction and convenience.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-[#F3F6FF] p-6 rounded-2xl shadow-sm border border-transparent hover:border-blue-200 transition-colors"
            >
              <h3 className="text-xl font-bold text-[#1D4ED8] mb-3">
                Our Vision
              </h3>
              <p className="text-gray-600">
                To be the most trusted and preferred home & commercial service
                provider in {city.name} by delivering top-tier workmanship with
                professional standards.
              </p>
            </motion.div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold mb-5">
              Why Choose Capital Cleaning & Maintenance?
            </h3>

            <div className="grid md:grid-cols-2 gap-4 text-sm md:text-base">
              <p className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full p-1 text-xs">✔</span>
                Trained & Vetted Service Professionals
              </p>
              <p className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full p-1 text-xs">✔</span>
                Advanced Cleaning & Diagnostic Equipment
              </p>
              <p className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full p-1 text-xs">✔</span>
                Residential & Commercial Deep Cleaning
              </p>
              <p className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full p-1 text-xs">✔</span>
                Geyser, AC Repair & Waterproofing Specialists
              </p>
              <p className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full p-1 text-xs">✔</span>
                Full {city.name} Coverage
              </p>
              <p className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full p-1 text-xs">✔</span>
                Transparent & Affordable Pricing
              </p>
              <p className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full p-1 text-xs">✔</span>
                Same-Day Dispatch & Quick Response
              </p>
              <p className="flex items-center gap-2">
                <span className="bg-white/20 rounded-full p-1 text-xs">✔</span>
                Instant WhatsApp Booking Support
              </p>
            </div>
          </div>

          {/* CTA */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="text-center mt-12"
          >
            <a
              href={whatsappLink}
              onClick={trackWhatsAppConversion}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#1D4ED8] text-white px-10 py-4 rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300 font-semibold text-lg"
            >
              Book Your Service Today 🚀
            </a>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
};

export default AboutUs;
