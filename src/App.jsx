import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route, useParams } from "react-router-dom";
import { lazy, Suspense } from "react";
import FloatingActions from "./components/FloatingActions";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import { CITIES } from "./data/siteData";

// 🔥 LAZY LOADED PAGES
const Home = lazy(() => import("./pages/Home"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ContactUs = lazy(() => import("./pages/ContectUs"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));

// ✅ CityGuard: Check karta hai ke URL wala shehar CITIES object mein mojood hai ya nahi
// Agar koi ghalat URL open kare (e.g., /random-url) to seedha 404 NotFound dikhayega
function CityGuard({ children }) {
  const { citySlug } = useParams();
  const normalizedSlug = citySlug?.toLowerCase();

  const isValidCity =
    normalizedSlug &&
    normalizedSlug !== "default" &&
    Object.prototype.hasOwnProperty.call(CITIES, normalizedSlug);

  if (!isValidCity) {
    return <NotFound />;
  }

  return children;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      {/* 🔥 SUSPENSE WRAPPER */}
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-[60vh]">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        }
      >
        <div className="pt-16 md:pt-20 min-h-screen">
          <Routes>
            {/* 1. Purane Main Routes (Purani Google SEO ranking bachane ke liye) */}
            <Route path="/" element={<Home />} />
            <Route path="/service/:slug" element={<ServiceDetail />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/about" element={<AboutUs />} />

            {/* 2. Universal Dynamic City Routes (Islamabad, Rawalpindi, Lahore + Future Cities) */}
            <Route
              path="/:citySlug"
              element={
                <CityGuard>
                  <Home />
                </CityGuard>
              }
            />
            <Route
              path="/:citySlug/service/:slug"
              element={
                <CityGuard>
                  <ServiceDetail />
                </CityGuard>
              }
            />
            <Route
              path="/:citySlug/services"
              element={
                <CityGuard>
                  <ServicesPage />
                </CityGuard>
              }
            />
            <Route
              path="/:citySlug/contact"
              element={
                <CityGuard>
                  <ContactUs />
                </CityGuard>
              }
            />
            <Route
              path="/:citySlug/about"
              element={
                <CityGuard>
                  <AboutUs />
                </CityGuard>
              }
            />

            {/* Fallback 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Suspense>

      <FloatingActions />
      <Footer />
    </>
  );
}

export default App;
