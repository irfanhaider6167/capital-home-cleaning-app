import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route, useParams } from "react-router-dom";
import FloatingActions from "./components/FloatingActions";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";
import { CITIES } from "./data/siteData";

// Static imports zaroori hain taake pre-rendering mein spinner ki jagah poora HTML render ho
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import ContactUs from "./pages/ContectUs";
import AboutUs from "./pages/AboutUs";
import ServiceDetail from "./pages/ServiceDetail";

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

      <div className="pt-16 md:pt-20 min-h-screen">
        <Routes>
          {/* 1. Purane Main Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/service/:slug" element={<ServiceDetail />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/about" element={<AboutUs />} />

          {/* 2. Universal Dynamic City Routes */}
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

      <FloatingActions />
      <Footer />
    </>
  );
}

export default App;
