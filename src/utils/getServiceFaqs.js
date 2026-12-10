const SERVICE_SPECIFIC_QA = {
  "home-deep-cleaning": (cityLabel) => [
    {
      question: `How long does full Home Deep Cleaning take in ${cityLabel}?`,
      answer: `A complete house or apartment deep cleaning in ${cityLabel} typically takes 4 to 8 hours depending on property size (5 Marla, 10 Marla, 1 Kanal, or apartment) and condition. Our team brings all machines and eco-friendly chemicals.`,
    },
    {
      question: `What areas are covered in your Home Deep Cleaning package?`,
      answer: `Our package covers bedroom and living room dusting, washroom descaling and sanitization, kitchen cabinets and grease removal, window glass and tracks, ceiling fans, and machine floor scrubbing.`,
    },
  ],
  "office-cleaning": (cityLabel) => [
    {
      question: `Do you offer after-hours or weekend Office Cleaning in ${cityLabel}?`,
      answer: `Yes, we provide flexible early morning, evening, and weekend commercial office cleaning in ${cityLabel} so your daily business operations are never interrupted.`,
    },
    {
      question: `What is included in commercial Office Cleaning?`,
      answer: `Our office cleaning covers workstation and desk sanitization, interior glass partitions, carpet vacuuming, floor mopping, washroom disinfection, and pantry cleaning.`,
    },
  ],
  "sofa-cleaning": (cityLabel) => [
    {
      question: `How long does Sofa Cleaning take to dry in ${cityLabel}?`,
      answer: `Using our low-moisture shampoo and vacuum extraction machines, fabric and velvet sofas typically dry within 2 to 4 hours with good room ventilation.`,
    },
    {
      question: `Is your sofa cleaning safe for delicate velvet, linen, and leather sofas?`,
      answer: `Yes, we inspect the upholstery fabric first and use pH-neutral, fabric-safe shampoos and conditioners that remove tough stains and odors without fading or shrinking.`,
    },
  ],
  "carpet-cleaning": (cityLabel) => [
    {
      question: `Can you clean wall-to-wall carpets at home or office in ${cityLabel}?`,
      answer: `Yes, our technicians perform on-site deep shampooing, rotary scrubbing, and hot-water/vacuum extraction for wall-to-wall carpets and area rugs without needing to remove them.`,
    },
    {
      question: `Does Carpet Cleaning remove pet odors, dust mites, and deep stains?`,
      answer: `Yes, our deep extraction process removes embedded dust, allergens, tea/coffee stains, and trapped odors while leaving carpets fresh and sanitized.`,
    },
  ],
  "mattress-cleaning": (cityLabel) => [
    {
      question: `How do you sanitize mattresses and remove dust mites?`,
      answer: `We use HEPA deep vacuuming, antibacterial steam/shampoo treatment, and stain extraction to eliminate dust mites, sweat stains, allergens, and odors from single and king-size mattresses.`,
    },
    {
      question: `How soon can we sleep on the mattress after cleaning?`,
      answer: `Our high-suction extraction removes most moisture immediately, allowing the mattress to dry completely within 2 to 3 hours.`,
    },
  ],
  "water-tank-cleaning": (cityLabel) => [
    {
      question: `How long does underground and overhead Water Tank Cleaning take in ${cityLabel}?`,
      answer: `Standard underground and overhead water tank cleaning takes 60 to 90 minutes. Our multi-stage process includes sludge dewatering, high-pressure wall washing, antibacterial disinfection, and clean water rinsing.`,
    },
    {
      question: `Are the chemicals used for water tank disinfection safe for drinking water?`,
      answer: `Yes, we use non-toxic, food-grade antibacterial disinfectants and rinse the tank thoroughly so your water supply is safe for household use immediately after service.`,
    },
  ],
  "solar-panel-cleaning": (cityLabel) => [
    {
      question: `How much efficiency improves after Solar Panel Cleaning in ${cityLabel}?`,
      answer: `Removing dust, smog buildup, and bird droppings typically restores 15% to 25% of lost solar power generation. We use soft non-abrasive brushes and clean water to protect the panel glass.`,
    },
    {
      question: `What is the best time of day for solar panel washing?`,
      answer: `We schedule solar panel cleaning in the early morning or late afternoon when panels are cool, preventing thermal shock to the glass and ensuring streak-free drying.`,
    },
  ],
  "geyser-heater-repair": (cityLabel) => [
    {
      question: `Which types of geysers and heaters do you repair in ${cityLabel}?`,
      answer: `Our technicians repair instant gas geysers, storage electric geysers, dual gas/electric geysers, and room gas heaters—fixing ignition issues, thermostat faults, heating elements, water pressure sensors, and gas leakages at your doorstep.`,
    },
    {
      question: `Do you provide genuine spare parts for instant geyser repair?`,
      answer: `Yes, we carry genuine ignition kits, diaphragms, thermostats, and heating elements for major brands so most geyser repairs are completed in a single visit.`,
    },
  ],
  "ac-fridge-repair": (cityLabel) => [
    {
      question: `What is included in your Inverter & Split AC Master Service in ${cityLabel}?`,
      answer: `Our AC master service includes indoor cooling coil pressure washing, outdoor condenser cleaning, drain line flushing, electrical amp check, and R410a/R22 refrigerant pressure inspection.`,
    },
    {
      question: `Do you offer doorstep refrigerator and deep freezer gas refilling?`,
      answer: `Yes, our HVAC technicians diagnose cooling issues, compressor faults, thermostat failures, and perform leak testing and gas refilling for single-door, double-door, and inverter refrigerators at your home.`,
    },
  ],
  "waterproofing-heat-proofing": (cityLabel) => [
    {
      question: `Can you fix bathroom or roof seepage without breaking existing tiles?`,
      answer: `Yes, for minor to moderate bathroom and roof tile seepage, we apply penetrating chemical grouting and multi-layer elastomeric waterproof coatings without dismantling your floor tiles.`,
    },
    {
      question: `How much does Roof Heat Proofing reduce indoor room temperature?`,
      answer: `Our reflective solar heat-proofing roof coating typically lowers top-floor roof surface temperatures and reduces indoor heat transfer by 4°C to 7°C during peak summer months.`,
    },
  ],
  painting: (cityLabel) => [
    {
      question: `Do you handle wall crack filling and primer before painting in ${cityLabel}?`,
      answer: `Yes, our painting team prepares surfaces properly with scraping, crack filling, wall putty, sanding, and primer coating before applying smooth interior or weather-resistant exterior paint.`,
    },
    {
      question: `Can you help with paint color selection and material estimates?`,
      answer: `Yes, we provide a free site inspection in ${cityLabel} to measure wall area, recommend durable paint finishes, and give an itemized labor and material quote.`,
    },
  ],
  plumbing: (cityLabel) => [
    {
      question: `What plumbing repairs and installations do you handle in ${cityLabel}?`,
      answer: `Our plumbers handle concealed and open pipe leak repairs, bathroom mixer and sanitary fittings, kitchen sink blockages, water motor/pump installation, and overhead water tank float valve replacements.`,
    },
    {
      question: `Do you provide emergency leak repair in ${cityLabel}?`,
      answer: `Yes, we offer fast same-day doorstep plumbing dispatch across ${cityLabel} for urgent pipe bursts, tap leaks, and drain blockages.`,
    },
  ],
  electrical: (cityLabel) => [
    {
      question: `What electrical services do you provide for homes and offices in ${cityLabel}?`,
      answer: `Our licensed electricians handle short-circuit troubleshooting, DB breaker box upgrades, UPS and inverter wiring, LED lights and chandelier installation, ceiling fans, and switch/socket replacements.`,
    },
    {
      question: `Are your electricians available for same-day fault repair?`,
      answer: `Yes, our technicians are available 7 days a week from 8:00 AM to 10:00 PM for quick electrical fault diagnosis and safe repairs.`,
    },
  ],
};

export function getServiceFaqs(service, city) {
  if (!service) return [];

  const cityLabel =
    !city || city.slug === ""
      ? "Islamabad, Rawalpindi, Lahore, and Sargodha"
      : city.name;

  const phone = city?.phone || "0313-7332085";
  const topAreas = Array.isArray(city?.areas)
    ? city.areas.slice(0, 6).join(", ")
    : cityLabel;

  const customBuilder = SERVICE_SPECIFIC_QA[service.slug];
  const specificFaqs = customBuilder
    ? customBuilder(cityLabel)
    : [
        {
          question: `What is included in your ${service.title} service in ${cityLabel}?`,
          answer: `Our ${service.title} service includes ${service.features.join(", ")}. All work is performed by trained technicians using professional tools.`,
        },
      ];

  const commonFaqs = [
    {
      question: `How much does ${service.title} cost in ${cityLabel}?`,
      answer: `${service.title} charges in ${cityLabel} depend on property size, equipment required, and scope of work. Call or WhatsApp Capital Cleaning & Maintenance at ${phone} for an instant free estimate.`,
    },
    {
      question: `Do you offer same-day ${service.title} in ${cityLabel}?`,
      answer: `Yes, we provide same-day and scheduled doorstep ${service.title} across ${topAreas}, and surrounding sectors in ${cityLabel} from 8:00 AM to 10:00 PM, 7 days a week.`,
    },
  ];

  return [...specificFaqs, ...commonFaqs];
}
