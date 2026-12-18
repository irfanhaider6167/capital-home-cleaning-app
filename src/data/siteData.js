// ==========================================
// 1. UNIVERSAL CITIES DATA
// ==========================================
export const CITIES = {
  default: {
    slug: "",
    name: "Pakistan (Islamabad, Rawalpindi, Lahore & Sargodha)",
    shortName: "All Cities",
    phone: "0313-7332085",
    whatsapp: "923137332085",
    email: "info@capitalcleaning.site",
    address: "Office # 1, Asim Market, Service Road, G-11, Islamabad",
    areas: [
      "G-11",
      "F-10",
      "F-11",
      "F-8",
      "F-7",
      "F-6",
      "E-11",
      "G-10",
      "I-8",
      "Bahria Town Phase 1-8",
      "DHA Phase 1-5",
      "Gulberg Greens",
      "B-17",
      "Chaklala Scheme III",
    ],
    seoTitle: "Cleaning Services Islamabad & Rawalpindi | Capital Cleaning",
    seoDescription:
      "Home deep cleaning, water tanks, carpets, sofas & solar panels in Islamabad, Rawalpindi, Lahore & Sargodha. Same-day booking—call 0313-7332085.",
  },

  islamabad: {
    slug: "islamabad",
    name: "Islamabad",
    shortName: "Islamabad",
    phone: "0313-7332085",
    whatsapp: "923137332085",
    email: "info@capitalcleaning.site",
    address: "Office # 1, Asim Market, Service Road, G-11, Islamabad",
    areas: [
      "G-11",
      "F-10",
      "F-11",
      "F-8",
      "F-7",
      "F-6",
      "E-11",
      "G-10",
      "I-8",
      "DHA Phase 1-5",
      "Bahria Enclave",
      "Gulberg Greens",
      "B-17",
      "G-13",
      "G-15",
    ],
    seoTitle:
      "Cleaning Services in Islamabad | Water Tank, Sofa & Deep Cleaning",
    seoDescription:
      "Same-day home deep cleaning, water tank, carpet, sofa & geyser repair across all CDA sectors of Islamabad. Call/WhatsApp 0313-7332085 from G-11.",
  },

  rawalpindi: {
    slug: "rawalpindi",
    name: "Rawalpindi",
    shortName: "Rawalpindi",
    phone: "0313-7332085",
    whatsapp: "923137332085",
    email: "info@capitalcleaning.site",
    address: "Mobile Dispatch Unit - Bahria Town & Chaklala, Rawalpindi",
    areas: [
      "Bahria Town Phase 1-8",
      "DHA Phase 1-2",
      "Chaklala Scheme III",
      "Saddar",
      "Satellite Town",
      "Askari 1-14",
      "Westridge",
      "Adiala Road",
      "Peshawar Road",
    ],
    seoTitle:
      "Home Deep Cleaning, Geyser & AC Repair in Rawalpindi | Capital Cleaning",
    seoDescription:
      "Same-day cleaning, water tank, geyser & AC repair, and roof waterproofing services in Bahria Town, DHA, Chaklala, and across Rawalpindi. Call 0313-7332085.",
  },

  lahore: {
    slug: "lahore",
    name: "Lahore",
    shortName: "Lahore",
    phone: "0313-7332085",
    whatsapp: "923137332085",
    email: "info@capitalcleaning.site",
    address: "Lahore Operations Hub, DHA & Gulberg, Lahore",
    areas: [
      "DHA Phase 1-9",
      "Gulberg",
      "Bahria Town Lahore",
      "Johar Town",
      "Model Town",
      "Cantt",
      "Askari",
      "Lake City",
      "Wapda Town",
      "Faisal Town",
    ],
    seoTitle:
      "Home Deep Cleaning, Geyser & AC Repair in Lahore | Capital Cleaning",
    seoDescription:
      "Professional residential & commercial cleaning, mattress & tank cleaning, geyser & AC repair in DHA, Gulberg, Bahria Town & across Lahore.",
  },

  sargodha: {
    slug: "sargodha",
    name: "Sargodha",
    shortName: "Sargodha",
    phone: "0313-7332085",
    whatsapp: "923137332085",
    email: "info@capitalcleaning.site",
    address:
      "Sargodha Operations Unit - Satellite Town & University Road, Sargodha",
    areas: [
      "Satellite Town",
      "University Road",
      "Cantt",
      "Khushab Road",
      "PAF Road",
      "Fatima Jinnah Road",
      "Queens Road",
      "Shadman Colony",
      "Model Town",
      "Faisalabad Road",
    ],
    seoTitle:
      "Home Deep Cleaning, Geyser & AC Repair in Sargodha | Capital Cleaning",
    seoDescription:
      "Professional home deep cleaning, sofa & water tank cleaning, geyser & AC repair, and roof waterproofing services across Satellite Town, University Road, Cantt, and all areas of Sargodha.",
  },
};

export const CITY_LIST = [
  CITIES.islamabad,
  CITIES.rawalpindi,
  CITIES.lahore,
  CITIES.sargodha,
];

// ==========================================
// 2. ALL SERVICES DATA (10 Purani + 3 Nayi + FAQs)
// ==========================================
export const services = [
  {
    slug: "home-deep-cleaning",
    category: "Cleaning",
    title: "Home Deep Cleaning",
    desc: "Capital Cleaning & Maintenance provides professional Home Deep Cleaning services for houses, apartments, villas, and residential properties. Our expert team uses modern cleaning equipment and effective solutions to remove dust, dirt, stains, germs, and bacteria for a fresh and hygienic home.",
    hero: "/images/house-cleaning-a-final.jpg",
    before: "/images/house-cleaning-b-final.jpg",
    after: "/images/house-cleaning-a-final.jpg",
    features: [
      "Complete Home Sanitization",
      "Kitchen & Bathroom Cleaning",
      "Dust, Dirt & Germ Removal",
      "Floor & Surface Disinfection",
      "Eco-Friendly Cleaning Solutions",
      "Professional Deep Cleaning",
    ],
    faqs: [
      {
        question: "How long does full Home Deep Cleaning take in {city}?",
        answer:
          "A complete house or apartment deep cleaning in {city} typically takes 4 to 8 hours depending on property size (5 Marla, 10 Marla, 1 Kanal, or apartment) and condition. Our team brings all machines and eco-friendly chemicals.",
      },
      {
        question: "What areas are covered in your Home Deep Cleaning package?",
        answer:
          "Our package covers bedroom and living room dusting, washroom descaling and sanitization, kitchen cabinets and grease removal, window glass and tracks, ceiling fans, and machine floor scrubbing.",
      },
      {
        question: "How much does Home Deep Cleaning cost in {city}?",
        answer:
          "Home Deep Cleaning charges in {city} depend on house size and whether the property is furnished or vacant. Call or WhatsApp Capital Cleaning & Maintenance at {phone} for an instant free quote.",
      },
      {
        question: "Do you offer same-day Home Deep Cleaning in {city}?",
        answer:
          "Yes, we provide same-day and scheduled doorstep Home Deep Cleaning across {areas}, and surrounding sectors in {city} from 8:00 AM to 10:00 PM, 7 days a week.",
      },
    ],
  },
  {
    slug: "office-cleaning",
    category: "Cleaning",
    title: "Office Cleaning",
    desc: "Capital Cleaning & Maintenance provides professional Office Cleaning services for offices, commercial buildings, and workplaces. We deliver reliable cleaning solutions to maintain clean, organized, and healthy working environments.",
    hero: "/images/office-cleaning-a-final.jpg",
    before: "/images/office-cleaning-b-final.jpg",
    after: "/images/office-cleaning-a-final.jpg",
    features: [
      "Desk Cleaning",
      "Glass Cleaning",
      "Floor Mopping",
      "Dusting",
      "Washroom Cleaning",
      "Trash Removal",
    ],
    faqs: [
      {
        question:
          "Do you offer after-hours or weekend Office Cleaning in {city}?",
        answer:
          "Yes, we provide flexible early morning, evening, and weekend commercial office cleaning in {city} so your daily business operations continue smoothly.",
      },
      {
        question: "What is included in commercial Office Cleaning?",
        answer:
          "Our office cleaning covers workstation and desk sanitization, interior glass partitions, carpet vacuuming, floor mopping, washroom disinfection, and pantry cleaning.",
      },
      {
        question: "How much does Office Cleaning cost in {city}?",
        answer:
          "Office Cleaning charges in {city} depend on square footage, workstation count, and one-time vs. scheduled service. Call or WhatsApp {phone} for a free site estimate.",
      },
      {
        question: "Which commercial areas do you cover in {city}?",
        answer:
          "We serve offices, clinics, and commercial plazas across {areas}, and nearby business districts in {city}.",
      },
    ],
  },
  {
    slug: "sofa-cleaning",
    category: "Cleaning",
    title: "Sofa Cleaning",
    desc: "Capital Cleaning & Maintenance provides professional Sofa Cleaning services for fabric, velvet, leather, and upholstered sofas. Our team removes stains, dust, dirt, and odors using safe and effective cleaning methods.",
    hero: "/images/sofa-after.webp",
    before: "/images/sofa-before.webp",
    after: "/images/sofa-after.webp",
    features: [
      "Deep Stain Removal",
      "Dust & Dirt Removal",
      "Odor & Germ Removal",
      "Eco-Friendly Cleaning",
      "Fabric Safe Cleaning",
      "Fast Drying Process",
    ],
    faqs: [
      {
        question: "How long does Sofa Cleaning take to dry in {city}?",
        answer:
          "Using our low-moisture shampoo and vacuum extraction machines, fabric and velvet sofas typically dry within 2 to 4 hours with normal room ventilation.",
      },
      {
        question:
          "Is your sofa cleaning safe for delicate velvet, linen, and leather sofas?",
        answer:
          "Yes, we inspect the upholstery fabric first and use pH-neutral, fabric-safe shampoos and conditioners that remove tough stains and odors without fading or shrinking.",
      },
      {
        question: "How much does Sofa Cleaning cost per seat in {city}?",
        answer:
          "Sofa Cleaning pricing in {city} depends on the total number of seats (5-seater, 7-seater, L-shape) and fabric type. Call or WhatsApp {phone} for an exact quote.",
      },
      {
        question: "Do you provide doorstep Sofa Cleaning in {city}?",
        answer:
          "Yes, our mobile upholstery team provides same-day doorstep Sofa Cleaning across {areas}, and all nearby areas in {city}.",
      },
    ],
  },
  {
    slug: "carpet-cleaning",
    category: "Cleaning",
    title: "Carpet Cleaning",
    seoTitle: "Carpet Cleaning {city} | Deep Stain Removal | Capital Cleaning",
    seoDescription:
      "Steam & shampoo carpet cleaning in {city}. Deep stain, allergen & odor removal with fast drying—call/WhatsApp {phone}.",
    desc: "Capital Cleaning & Maintenance provides professional Carpet Cleaning services for homes, offices, and commercial properties. We remove deep stains, dust, allergens, and odors to restore freshness and cleanliness.",
    hero: "/images/carpet-after.webp",
    before: "/images/carpet-before.webp",
    after: "/images/carpet-after.webp",
    features: [
      "Deep Stain Removal",
      "Dust & Dirt Removal",
      "Odor Elimination",
      "Bacteria & Allergen Removal",
      "Eco-Friendly Cleaning",
      "Fast Drying Process",
    ],
    faqs: [
      {
        question:
          "Can you clean wall-to-wall carpets at home or office in {city}?",
        answer:
          "Yes, our technicians perform on-site deep shampooing, rotary scrubbing, and vacuum extraction for wall-to-wall carpets and area rugs without needing to remove them.",
      },
      {
        question:
          "Does Carpet Cleaning remove pet odors, dust mites, and deep stains?",
        answer:
          "Yes, our deep extraction process removes embedded dust, allergens, tea/coffee stains, and trapped odors while leaving carpets fresh and sanitized.",
      },
      {
        question: "How much does Carpet Cleaning cost in {city}?",
        answer:
          "Carpet Cleaning rates in {city} are based on carpet dimensions (square feet) and pile type. Contact us on phone or WhatsApp at {phone} for an instant quote.",
      },
      {
        question: "Do you offer same-day Carpet Cleaning in {city}?",
        answer:
          "Yes, we offer same-day doorstep Carpet Cleaning across {areas}, and surrounding sectors in {city}.",
      },
    ],
  },
  {
    slug: "mattress-cleaning",
    category: "Cleaning",
    title: "Mattress Cleaning",
    seoTitle: "Mattress Cleaning {city} | Dust Mite Removal | Capital Cleaning",
    seoDescription:
      "Deep mattress cleaning & sanitization in {city}. Removes dust mites, allergens & odors with fast drying—call/WhatsApp {phone}.",
    desc: "Capital Cleaning & Maintenance provides professional Mattress Cleaning services to remove stains, dust, odors, and allergens. Our cleaning process helps create a fresh, hygienic, and healthier sleeping environment.",
    hero: "/images/mattress-after.webp",
    before: "/images/mattress-before.webp",
    after: "/images/mattress-after.webp",
    features: [
      "Deep Stain Removal",
      "Dust & Dirt Removal",
      "Odor Elimination",
      "Bacteria & Allergen Removal",
      "Eco-Friendly Cleaning",
      "Fast Drying Process",
    ],
    faqs: [
      {
        question: "How do you sanitize mattresses and remove dust mites?",
        answer:
          "We use HEPA deep vacuuming, antibacterial shampoo/steam treatment, and high-suction stain extraction to remove dust mites, sweat stains, allergens, and odors from single and king-size mattresses.",
      },
      {
        question: "How soon can we sleep on the mattress after cleaning?",
        answer:
          "Our high-suction extraction removes excess moisture right away, allowing the mattress to dry within 2 to 3 hours.",
      },
      {
        question: "How much does Mattress Cleaning cost in {city}?",
        answer:
          "Mattress Cleaning pricing in {city} depends on mattress size (single, queen, or king) and single-side or both-side treatment. Call or WhatsApp {phone} for rates.",
      },
      {
        question: "Which areas in {city} do you serve for Mattress Cleaning?",
        answer:
          "We provide doorstep Mattress Cleaning across {areas}, and nearby residential sectors in {city}.",
      },
    ],
  },
  {
    slug: "water-tank-cleaning",
    category: "Cleaning",
    title: "Water Tank Cleaning",
    seoTitle:
      "Water Tank Cleaning {city} | Same-Day Service | Capital Cleaning",
    seoDescription:
      "Hygienic underground & overhead water tank cleaning in {city}. Sludge removal & antibacterial sanitization—call/WhatsApp {phone}.",
    desc: "Capital Cleaning & Maintenance provides professional Water Tank Cleaning services for underground and overhead water tanks. We remove dirt, sludge, bacteria, and contamination to ensure safe and hygienic water storage.",
    hero: "/images/water-tank-after.webp",
    before: "/images/water-tank-before.webp",
    after: "/images/water-tank-after.webp",
    features: [
      "Sludge & Dirt Removal",
      "Algae & Bacteria Cleaning",
      "Complete Tank Sanitization",
      "Odor Elimination",
      "Safe Drinking Water",
      "Underground & Overhead Tank Cleaning",
    ],
    faqs: [
      {
        question:
          "How long does underground and overhead Water Tank Cleaning take in {city}?",
        answer:
          "Standard underground and overhead water tank cleaning takes about 60 to 90 minutes. Our multi-stage process includes sludge dewatering, high-pressure wall washing, antibacterial disinfection, and clean water rinsing.",
      },
      {
        question:
          "Are the chemicals used for water tank disinfection safe for drinking water?",
        answer:
          "Yes, we use non-toxic, food-grade antibacterial disinfectants and rinse the tank thoroughly so your water supply is safe for household use immediately after service.",
      },
      {
        question: "How much does Water Tank Cleaning cost in {city}?",
        answer:
          "Water Tank Cleaning charges in {city} depend on tank capacity (gallons/liters) and whether you need both underground and overhead tanks cleaned. Call or WhatsApp {phone} for a package price.",
      },
      {
        question: "Do you offer same-day Water Tank Cleaning in {city}?",
        answer:
          "Yes, we provide same-day doorstep Water Tank Cleaning across {areas}, and surrounding sectors in {city}.",
      },
    ],
  },
  {
    slug: "solar-panel-cleaning",
    category: "Cleaning",
    title: "Solar Panel Cleaning",
    desc: "Capital Cleaning & Maintenance provides professional Solar Panel Cleaning services. We remove dust, dirt, bird droppings, and other buildup from solar panels to help maintain their performance and improve sunlight absorption. Our solar panel cleaning service helps keep residential and commercial solar systems clean and well-maintained.",
    hero: "/images/solar-panel-cleaning-after.webp",
    before: "/images/solar-panel-cleaning-before.webp",
    after: "/images/solar-panel-cleaning-after.webp",
    features: [
      "Professional Solar Panel Cleaning",
      "Dust & Dirt Removal",
      "Bird Droppings & Stain Removal",
      "Residential Solar Panel Cleaning",
      "Commercial Solar Panel Cleaning",
      "High-Efficiency Cleaning Solutions",
    ],
    faqs: [
      {
        question:
          "How much efficiency improves after Solar Panel Cleaning in {city}?",
        answer:
          "Removing dust, smog buildup, and bird droppings typically restores 15% to 25% of lost solar power generation. We use soft non-abrasive brushes and clean water to protect the panel glass.",
      },
      {
        question: "What is the best time of day for solar panel washing?",
        answer:
          "We schedule solar panel cleaning in the early morning or late afternoon when panels are cool, preventing thermal shock to the glass and ensuring streak-free drying.",
      },
      {
        question: "How much does Solar Panel Cleaning cost in {city}?",
        answer:
          "Solar Panel Cleaning rates in {city} depend on system size (5kW, 10kW, 15kW, or commercial kW capacity) and roof access. Call or WhatsApp {phone} for an instant quote.",
      },
      {
        question:
          "Do you clean both residential and commercial solar systems in {city}?",
        answer:
          "Yes, we clean residential rooftop plates and commercial solar arrays across {areas}, and nearby areas in {city}.",
      },
    ],
  },

  // 🔥 NAYI SERVICES
  {
    slug: "geyser-heater-repair",
    category: "Appliance Repair",
    title: "Geyser & Heater Repair",
    desc: "Capital Cleaning & Maintenance provides fast and reliable Geyser and Gas Heater repair, servicing, and installation for homes and offices. Our experienced technicians fix instant gas geysers, electric geysers, thermostats, heating elements, and gas leakage issues at your doorstep.",
    hero: "/images/geyser-repair-after.webp",
    before: "/images/geyser-repair-before.webp",
    after: "/images/geyser-repair-after.webp",
    features: [
      "Instant & Storage Geyser Repair",
      "Thermostat & Heating Element Fix",
      "Gas Heater Service & Repair",
      "Gas Leakage & Ignition Fix",
      "New Geyser Installation",
      "Genuine Spare Parts",
    ],
    faqs: [
      {
        question: "Which types of geysers and heaters do you repair in {city}?",
        answer:
          "Our technicians repair instant gas geysers, storage electric geysers, dual gas/electric geysers, and room gas heaters—fixing ignition issues, thermostat faults, heating elements, water pressure sensors, and gas leakages at your doorstep.",
      },
      {
        question:
          "Do you provide genuine spare parts for instant geyser repair?",
        answer:
          "Yes, we carry genuine ignition kits, diaphragms, thermostats, and heating elements for major brands so most geyser repairs are completed in a single visit.",
      },
      {
        question: "How much does Geyser & Heater Repair cost in {city}?",
        answer:
          "Service and repair charges in {city} depend on the fault diagnosis and required replacement parts. Call or WhatsApp {phone} for quick doorstep inspection.",
      },
      {
        question: "Do you offer same-day Geyser Repair in {city}?",
        answer:
          "Yes, our technicians provide same-day doorstep Geyser & Heater Repair across {areas}, and surrounding sectors in {city}.",
      },
    ],
  },
  {
    slug: "ac-fridge-repair",
    category: "Appliance Repair",
    title: "AC & Refrigerator Repair",
    desc: "Capital Cleaning & Maintenance provides expert Split & Inverter AC servicing, gas refilling, installation, and refrigerator/deep freezer repair. Our skilled HVAC technicians ensure fast cooling performance and reliable doorstep maintenance.",
    hero: "/images/ac-repair-after.webp",
    before: "/images/ac-repair-before.webp",
    after: "/images/ac-repair-after.webp",
    features: [
      "Inverter & Split AC Master Service",
      "AC Gas Refilling (R410a / R22)",
      "AC Installation & Dismantling",
      "Refrigerator & Freezer Repair",
      "Cooling & Compressor Fix",
      "Same-Day Doorstep Service",
    ],
    faqs: [
      {
        question:
          "What is included in your Inverter & Split AC Master Service in {city}?",
        answer:
          "Our AC master service includes indoor cooling coil pressure washing, outdoor condenser cleaning, drain line flushing, electrical amp check, and R410a/R22 refrigerant pressure inspection.",
      },
      {
        question:
          "Do you offer doorstep refrigerator and deep freezer gas refilling?",
        answer:
          "Yes, our HVAC technicians diagnose cooling issues, compressor faults, thermostat failures, and perform leak testing and gas refilling for single-door, double-door, and inverter refrigerators at your home.",
      },
      {
        question: "How much does AC service or gas refilling cost in {city}?",
        answer:
          "AC master service, installation, and R410a/R22 gas refilling rates in {city} depend on AC tonnage (1 Ton, 1.5 Ton, 2 Ton) and gas level needed. Call or WhatsApp {phone} for today's rates.",
      },
      {
        question: "Do you provide same-day AC & Fridge Repair in {city}?",
        answer:
          "Yes, we offer same-day doorstep HVAC service across {areas}, and nearby areas in {city} from 8:00 AM to 10:00 PM.",
      },
    ],
  },
  {
    slug: "waterproofing-heat-proofing",
    category: "Waterproofing",
    title: "Roof & Tank Waterproofing",
    desc: "Capital Cleaning & Maintenance provides permanent Roof Waterproofing, Underground Water Tank seepage treatment, Bathroom leakage solutions, and Solar Roof Heat Proofing using high-grade elastomeric chemicals to protect your property from water damage and extreme heat.",
    hero: "/images/waterproofing-after.webp",
    before: "/images/waterproofing-before.webp",
    after: "/images/waterproofing-after.webp",
    features: [
      "Roof Seepage & Leakage Treatment",
      "Underground & Overhead Tank Sealing",
      "Bathroom Leakage (No Tile Breaking)",
      "Summer Roof Heat Proofing Coating",
      "Multi-Layer Elastomeric Protection",
      "Long-Lasting Weather Resistance",
    ],
    faqs: [
      {
        question:
          "Can you fix bathroom or roof seepage without breaking existing tiles?",
        answer:
          "Yes, for minor to moderate bathroom and roof tile seepage, we apply penetrating chemical grouting and multi-layer elastomeric waterproof coatings without dismantling your floor tiles.",
      },
      {
        question:
          "How much does Roof Heat Proofing reduce indoor room temperature?",
        answer:
          "Our reflective solar heat-proofing roof coating typically lowers top-floor roof surface temperatures and reduces indoor heat transfer by 4°C to 7°C during peak summer months.",
      },
      {
        question:
          "How much does Roof & Tank Waterproofing cost per sq. ft. in {city}?",
        answer:
          "Waterproofing and heat-proofing rates in {city} depend on total roof/tank area in square feet and surface condition. Call or WhatsApp {phone} for a free site measurement.",
      },
      {
        question: "Which areas do you serve for Waterproofing in {city}?",
        answer:
          "Our waterproofing team serves residential and commercial buildings across {areas}, and surrounding sectors in {city}.",
      },
    ],
  },

  // --- EXISTING MAINTENANCE SERVICES ---
  {
    slug: "painting",
    category: "Maintenance",
    title: "Painting Services",
    desc: "Capital Cleaning & Maintenance provides professional Painting services for homes, offices, apartments, and commercial buildings. We deliver smooth finishing, quality workmanship, and attractive results.",
    hero: "/images/paint-a-final.jpg",
    before: "/images/paint-b-final.jpg",
    after: "/images/paint-a-final.jpg",
    features: [
      "Wall Painting",
      "Interior Painting",
      "Exterior Painting",
      "Crack Filling",
      "Primer Coating",
      "Premium Finish",
    ],
    faqs: [
      {
        question:
          "Do you handle wall crack filling and primer before painting in {city}?",
        answer:
          "Yes, our painting team prepares surfaces properly with scraping, crack filling, wall putty, sanding, and primer coating before applying smooth interior or weather-resistant exterior paint.",
      },
      {
        question:
          "Can you help with paint color selection and material estimates?",
        answer:
          "Yes, we provide a free site inspection in {city} to measure wall area, recommend durable paint finishes, and give an itemized labor and material quote.",
      },
      {
        question: "How much does House or Office Painting cost in {city}?",
        answer:
          "Painting rates in {city} depend on covered wall area, paint brand/finish, and whether old paint scraping is required. Call or WhatsApp {phone} for a free inspection.",
      },
      {
        question: "Which areas in {city} do you cover for Painting Services?",
        answer:
          "We provide interior and exterior painting across {areas}, and nearby residential and commercial areas in {city}.",
      },
    ],
  },
  {
    slug: "plumbing",
    category: "Maintenance",
    title: "Plumbing Services",
    desc: "Capital Cleaning & Maintenance provides professional Plumbing services including leak repairs, pipe installation, bathroom fittings, kitchen plumbing, and maintenance solutions for homes and offices.",
    hero: "/images/plumbring-a-final.jpg",
    before: "/images/plumbring-b-final.jpg",
    after: "/images/plumbring-a-final.jpg",
    features: [
      "Leak Repair",
      "Pipe Installation",
      "Bathroom Fittings",
      "Kitchen Plumbing",
      "Water Tank Connection",
      "Drain Cleaning",
    ],
    faqs: [
      {
        question:
          "What plumbing repairs and installations do you handle in {city}?",
        answer:
          "Our plumbers handle concealed and open pipe leak repairs, bathroom mixer and sanitary fittings, kitchen sink blockages, water motor/pump installation, and overhead water tank float valve replacements.",
      },
      {
        question: "Do you provide same-day leak repair in {city}?",
        answer:
          "Yes, we offer fast same-day doorstep plumbing dispatch across {city} for urgent pipe leaks, tap replacements, and drain blockages.",
      },
      {
        question: "How much does a Plumber visit cost in {city}?",
        answer:
          "Plumbing charges in {city} depend on the repair work or fittings required. Call or WhatsApp {phone} for quick pricing and technician dispatch.",
      },
      {
        question: "Which sectors and societies do you serve in {city}?",
        answer:
          "Our plumbers operate across {areas}, and surrounding neighborhoods in {city} 7 days a week.",
      },
    ],
  },
  {
    slug: "electrical",
    category: "Maintenance",
    title: "Electrical Services",
    desc: "Capital Cleaning & Maintenance provides professional Electrical services including installation, repair, wiring, lighting, and maintenance solutions for homes, offices, and commercial properties.",
    hero: "/images/electrition-a-final.webp",
    before: "/images/electrition-b-final.jpg",
    after: "/images/electrition-a-final.webp",
    features: [
      "Wiring",
      "Switch Installation",
      "Socket Repair",
      "Light Installation",
      "Fan Installation",
      "Electrical Maintenance",
    ],
    faqs: [
      {
        question:
          "What electrical services do you provide for homes and offices in {city}?",
        answer:
          "Our technicians handle short-circuit troubleshooting, DB breaker box upgrades, UPS and inverter wiring, LED lights and chandelier installation, ceiling fans, and switch/socket replacements.",
      },
      {
        question: "Are your electricians available for same-day fault repair?",
        answer:
          "Yes, our technicians are available 7 days a week from 8:00 AM to 10:00 PM for quick electrical fault diagnosis and safe repairs in {city}.",
      },
      {
        question: "How much does Electrical Repair or Wiring cost in {city}?",
        answer:
          "Electrical service rates in {city} depend on the fault, number of points/fixtures, and wiring length. Call or WhatsApp {phone} for an immediate estimate.",
      },
      {
        question: "Which areas in {city} do you cover for Electrical Services?",
        answer:
          "We provide doorstep electrical maintenance across {areas}, and nearby sectors in {city}.",
      },
    ],
  },
];

// ==========================================
// 3. FAQ HELPER (Replaces {city}, {areas}, {phone} dynamically)
// ==========================================
export function getServiceFaqs(service, city) {
  if (!service || !Array.isArray(service.faqs)) return [];

  const cityLabel =
    !city || city.slug === ""
      ? "Islamabad, Rawalpindi, Lahore, and Sargodha"
      : city.name;

  const phone = city?.phone || "0313-7332085";
  const topAreas = Array.isArray(city?.areas)
    ? city.areas.slice(0, 6).join(", ")
    : cityLabel;

  const formatText = (text) =>
    text
      .replaceAll("{city}", cityLabel)
      .replaceAll("{phone}", phone)
      .replaceAll("{areas}", topAreas);

  return service.faqs.map((item) => ({
    question: formatText(item.question),
    answer: formatText(item.answer),
  }));
}
