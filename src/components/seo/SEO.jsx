import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams } from "react-router-dom";
import { useCityContext } from "../../hooks/useCityContext";
import { services } from "../../data/siteData";

function buildDefaultFaqs(city, currentService, formattedPhone) {
  const cityLabel =
    city.slug === ""
      ? "Islamabad, Rawalpindi, Lahore, and Sargodha"
      : city.name;

  const topAreas = Array.isArray(city.areas)
    ? city.areas.slice(0, 5).join(", ")
    : cityLabel;

  if (currentService) {
    return [
      {
        question: `How much does ${currentService.title} cost in ${cityLabel}?`,
        answer: `${currentService.title} charges in ${cityLabel} depend on property size, condition, and scope of work. Call or WhatsApp Capital Cleaning & Maintenance at ${formattedPhone} (${city.phone}) for an instant free quote.`,
      },
      {
        question: `Do you offer same-day ${currentService.title} in ${cityLabel}?`,
        answer: `Yes, our technicians provide same-day and scheduled doorstep ${currentService.title} across ${topAreas}, and all nearby sectors in ${cityLabel}.`,
      },
      {
        question: `What is included in your ${currentService.title} service?`,
        answer: `Our ${currentService.title} service covers ${currentService.features.join(", ")} using professional equipment and safe materials.`,
      },
    ];
  }

  return [
    {
      question: `What cleaning and maintenance services do you offer in ${cityLabel}?`,
      answer: `Capital Cleaning & Maintenance provides home deep cleaning, office cleaning, sofa, carpet & mattress cleaning, underground & overhead water tank cleaning, solar panel cleaning, geyser & heater repair, AC & refrigerator repair, roof waterproofing, painting, plumbing, and electrical services in ${cityLabel}.`,
    },
    {
      question: `How can I book a service with Capital Cleaning & Maintenance in ${cityLabel}?`,
      answer: `You can book online at www.capitalcleaning.site or call/WhatsApp us at ${city.phone} (${formattedPhone}) between 8:00 AM and 10:00 PM, 7 days a week.`,
    },
    {
      question: `Which areas do you serve in ${cityLabel}?`,
      answer: `We provide doorstep service across ${topAreas}, and surrounding residential and commercial areas in ${cityLabel}.`,
    },
  ];
}

export default function SEO({
  title,
  description,
  keywords,
  url,
  image,
  faqs = null,
}) {
  const location = useLocation();
  const { slug } = useParams();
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
    location.pathname === "/"
      ? "/"
      : `${location.pathname.replace(/\/+$/, "")}/`;

  // Use provided URL (normalized to www + trailing slash) or auto-build from current route
  const canonicalUrl = url
    ? `${url.replace("https://capitalcleaning.site", baseUrl).replace(/\/+$/, "")}/`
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

  // Detect active service if on /service/:slug or /:citySlug/service/:slug
  const currentService = slug
    ? services.find((item) => item.slug === slug) || null
    : null;

  // Dynamic Schema areaServed (Cities + Specific Sectors/Areas for AI Local Search)
  const baseCities =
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

  const sectorPlaces =
    city.slug && Array.isArray(city.areas)
      ? city.areas.map((area) => ({
          "@type": "Place",
          name: `${area}, ${city.name}`,
        }))
      : [];

  const schemaAreaServed = [...baseCities, ...sectorPlaces];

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

  // 1. LocalBusiness Schema
  const localBusinessSchema = {
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${baseUrl}/#business`,
    name: "Capital Cleaning & Maintenance",
    image: `${baseUrl}/images/logo-icon.png`,
    logo: {
      "@type": "ImageObject",
      url: `${baseUrl}/images/logo-icon.png`,
    },
    url: baseUrl,
    telephone: formattedPhone,
    email: city.email || "info@capitalcleaning.site",
    priceRange: "PKR",
    founder: {
      "@type": "Person",
      name: "Irfan Haider",
    },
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
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cleaning, Appliance Repair & Maintenance Services",
      itemListElement: services.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.title,
          url: `${baseUrl}${city.slug ? `/${city.slug}` : ""}/service/${item.slug}/`,
        },
      })),
    },
  };

  // 2. Service Schema (Only emitted on Service Detail pages)
  const serviceSchema = currentService
    ? {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: serviceName,
        description: finalDescription,
        url: canonicalUrl,
        image: ogImage,
        serviceType: currentService.title,
        category: currentService.category,
        areaServed: schemaAreaServed,
        provider: {
          "@id": `${baseUrl}/#business`,
        },
      }
    : null;

  // 3. FAQPage Schema (Custom faqs prop OR dynamic city/service FAQs)
  const activeFaqs =
    Array.isArray(faqs) && faqs.length > 0
      ? faqs
      : buildDefaultFaqs(city, currentService, formattedPhone);

  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: activeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      localBusinessSchema,
      ...(serviceSchema ? [serviceSchema] : []),
      faqSchema,
    ],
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
          STRUCTURED DATA (@graph)
      ========================== */}
      <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
    </Helmet>
  );
}
