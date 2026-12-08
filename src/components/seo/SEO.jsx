import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { useCityContext } from "../../hooks/useCityContext";

export default function SEO({ title, description, keywords, url, image }) {
  const location = useLocation();
  const { city } = useCityContext();

  // Dynamic fallback from siteData.js (city.seoTitle & city.seoDescription)
  const finalTitle =
    title || city.seoTitle || `Capital Cleaning & Maintenance | ${city.name}`;

  const finalDescription =
    description ||
    city.seoDescription ||
    `Professional cleaning, geyser & AC repair, and roof waterproofing services in ${city.name}.`;

  // Base URL matching .htaccess (https://www.capitalcleaning.site)
  const baseUrl = "https://www.capitalcleaning.site";
  const cleanPath =
    location.pathname === "/" ? "/" : location.pathname.replace(/\/+$/, "");

  // Use provided URL (normalized to www) or auto-build from current route
  const canonicalUrl = url
    ? url.replace("https://capitalcleaning.site", baseUrl)
    : `${baseUrl}${cleanPath}`;

  // Force browser tab title and meta description to update immediately on every route/city change
  useEffect(() => {
    document.title = finalTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", finalDescription);
    }
  }, [finalTitle, finalDescription, location.pathname]);

  // Normalize image path to full URL with new HD logo-icon fallback
  const ogImage = image
    ? image.startsWith("http")
      ? image.replace("https://capitalcleaning.site", baseUrl)
      : `${baseUrl}${image}`
    : `${baseUrl}/images/logo-icon.png`;

  // Dynamic Schema areaServed based on active city
  const schemaAreaServed =
    city.slug === "islamabad"
      ? [{ "@type": "City", name: "Islamabad" }]
      : city.slug === "rawalpindi"
        ? [{ "@type": "City", name: "Rawalpindi" }]
        : city.slug === "lahore"
          ? [{ "@type": "City", name: "Lahore" }]
          : city.slug === "sargodha"
            ? [{ "@type": "City", name: "Sargodha" }]
            : [
                { "@type": "City", name: "Islamabad" },
                { "@type": "City", name: "Rawalpindi" },
                { "@type": "City", name: "Lahore" },
                { "@type": "City", name: "Sargodha" },
              ];

  // Dynamic Schema Address Locality & Region
  const addressLocality =
    city.slug === "rawalpindi"
      ? "Rawalpindi"
      : city.slug === "lahore"
        ? "Lahore"
        : city.slug === "sargodha"
          ? "Sargodha"
          : "Islamabad";

  const addressRegion =
    city.slug === "rawalpindi" ||
    city.slug === "lahore" ||
    city.slug === "sargodha"
      ? "Punjab"
      : "Islamabad Capital Territory";

  // Format phone number to international +92 format for Schema
  const formattedPhone = `+${city.whatsapp}`;

  // Extract clean service name from SEO title
  const serviceName = finalTitle?.split(" | ")[0] || finalTitle;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: serviceName,
    description: finalDescription,
    url: canonicalUrl,
    image: ogImage,
    serviceType: serviceName,
    areaServed: schemaAreaServed,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#business`,
      name: "Capital Cleaning & Maintenance",
      image: `${baseUrl}/images/logo-icon.png`,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/images/logo-icon.png`,
      },
      url: baseUrl,
      telephone: formattedPhone,
      priceRange: "PKR",
      address: {
        "@type": "PostalAddress",
        streetAddress: city.address,
        addressLocality: addressLocality,
        addressRegion: addressRegion,
        addressCountry: "PK",
      },
      areaServed: schemaAreaServed,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "22:00",
        },
      ],
    },
  };

  return (
    <Helmet key={canonicalUrl}>
      {/* =========================
          BASIC SEO
      ========================== */}
      <title>{finalTitle}</title>
      <meta name="author" content="Capital Cleaning & Maintenance" />
      <meta name="description" content={finalDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
      />
      <meta name="theme-color" content="#1D4ED8" />

      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Geo Tags for Local SEO */}
      <meta name="geo.region" content="PK" />
      <meta name="geo.placename" content={city.name} />

      {/* =========================
          OPEN GRAPH
      ========================== */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta
        property="og:image:alt"
        content={`${serviceName} in ${city.name}`}
      />
      <meta property="og:site_name" content="Capital Cleaning & Maintenance" />

      {/* =========================
          TWITTER / X
      ========================== */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={ogImage} />
      <meta
        name="twitter:image:alt"
        content={`${serviceName} in ${city.name}`}
      />

      {/* =========================
          SERVICE SCHEMA (JSON-LD)
      ========================== */}
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
    </Helmet>
  );
}
