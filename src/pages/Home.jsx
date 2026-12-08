import React from "react";
import Hero from "../components/Hero";
import ServicesPage from "./ServicesPage";
import Testimonials from "../components/Testimonials";
import SEO from "../components/seo/SEO";
import { Link } from "react-router-dom";
import { useCityContext } from "../hooks/useCityContext";
import { services, CITY_LIST } from "../data/siteData";

function Home() {
  // ✅ Universal City Context (Default Pakistan, Islamabad, Rawalpindi, Lahore, Sargodha)
  const { city, basePath } = useCityContext();

  // ✅ Dynamic service path generator
  const getServicePath = (slug) => `${basePath}/service/${slug}`;

  const seoKeywords =
    city.slug === ""
      ? "Capital Cleaning & Maintenance, home deep cleaning Pakistan, sofa cleaning Islamabad, geyser repair Rawalpindi, AC repair Lahore, roof waterproofing Sargodha"
      : `cleaning services ${city.name}, geyser repair ${city.name}, ac repair ${city.name}, roof waterproofing ${city.name}, home deep cleaning ${city.name}, sofa cleaning ${city.name}, water tank cleaning ${city.name}, solar panel cleaning ${city.name}`;

  return (
    <>
      {/* ✅ Automatically pulls city.seoTitle & city.seoDescription from siteData.js */}
      <SEO keywords={seoKeywords} />

      {/* Hero Section */}
      <Hero />

      {/* Services Section */}
      <ServicesPage />

      {/* Internal Service Links Section */}
      <section className="bg-blue-50 px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 md:text-3xl">
            Our Professional Services in {city.name}
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={getServicePath(service.slug)}
                className="rounded-lg bg-white px-4 py-3 text-center text-sm font-medium text-blue-700 shadow-sm transition hover:bg-blue-700 hover:text-white flex items-center justify-center"
              >
                {service.title}
              </Link>
            ))}
          </div>

          {/* ✅ City Hub Quick Links (SEO Internal Linking across cities) */}
          <div className="mt-8 pt-6 border-t border-blue-200/60 flex flex-wrap items-center justify-center gap-3 text-sm">
            <span className="font-semibold text-gray-700">
              Select Your City:
            </span>
            {CITY_LIST.map((targetCity) => (
              <Link
                key={targetCity.slug}
                to={`/${targetCity.slug}`}
                className={`px-4 py-1.5 rounded-full font-semibold transition ${
                  city.slug === targetCity.slug
                    ? "bg-blue-700 text-white shadow-sm"
                    : "bg-white text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white"
                }`}
              >
                {targetCity.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}

export default Home;
