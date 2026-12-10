import { useEffect, useMemo, useState } from "react";
import { renderToString } from "react-dom/server";
import { Link, NavLink, Route, Routes, StaticRouter, useLocation, useNavigate, useParams } from "react-router-dom";
import * as HelmetAsync from "react-helmet-async";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "framer-motion";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { FaArrowRight, FaBed, FaBolt, FaBuilding, FaCheckCircle, FaChevronDown, FaClock, FaCouch, FaEnvelope, FaFire, FaGoogle, FaHome, FaMapMarkerAlt, FaPaintBrush, FaPhoneAlt, FaShieldAlt, FaSnowflake, FaSolarPanel, FaStar, FaWater, FaWhatsapp, FaWrench } from "react-icons/fa";
import { FaRug } from "react-icons/fa6";
//#region src/data/siteData.js
var CITIES = {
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
			"Chaklala Scheme III"
		],
		seoTitle: "Capital Cleaning & Maintenance | Professional Services Pakistan",
		seoDescription: "Book trusted home deep cleaning, sofa & tank cleaning, geyser & AC repair, and roof waterproofing in Islamabad, Rawalpindi, Lahore & Sargodha. Call 0313-7332085."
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
			"G-15"
		],
		seoTitle: "Home Deep Cleaning, Geyser & AC Repair in Islamabad | Capital Cleaning",
		seoDescription: "Trusted home deep cleaning, sofa & tank cleaning, geyser & AC repair, and roof waterproofing in all CDA sectors and housing societies of Islamabad. Call 0313-7332085."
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
			"Peshawar Road"
		],
		seoTitle: "Home Deep Cleaning, Geyser & AC Repair in Rawalpindi | Capital Cleaning",
		seoDescription: "Same-day cleaning, geyser & AC repair, and roof waterproofing services in Bahria Town, DHA, Chaklala, and across Rawalpindi. Call 0313-7332085."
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
			"Faisal Town"
		],
		seoTitle: "Home Deep Cleaning, Geyser & AC Repair in Lahore | Capital Cleaning",
		seoDescription: "Professional residential & commercial cleaning, geyser & AC repair, and roof waterproofing services in DHA, Gulberg, Bahria Town, and across Lahore."
	},
	sargodha: {
		slug: "sargodha",
		name: "Sargodha",
		shortName: "Sargodha",
		phone: "0313-7332085",
		whatsapp: "923137332085",
		email: "info@capitalcleaning.site",
		address: "Sargodha Operations Unit - Satellite Town & University Road, Sargodha",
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
			"Faisalabad Road"
		],
		seoTitle: "Home Deep Cleaning, Geyser & AC Repair in Sargodha | Capital Cleaning",
		seoDescription: "Professional home deep cleaning, sofa & water tank cleaning, geyser & AC repair, and roof waterproofing services across Satellite Town, University Road, Cantt, and all areas of Sargodha."
	}
};
var CITY_LIST = [
	CITIES.islamabad,
	CITIES.rawalpindi,
	CITIES.lahore,
	CITIES.sargodha
];
var services = [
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
			"Professional Deep Cleaning"
		],
		faqs: [
			{
				question: "How long does full Home Deep Cleaning take in {city}?",
				answer: "A complete house or apartment deep cleaning in {city} typically takes 4 to 8 hours depending on property size (5 Marla, 10 Marla, 1 Kanal, or apartment) and condition. Our team brings all machines and eco-friendly chemicals."
			},
			{
				question: "What areas are covered in your Home Deep Cleaning package?",
				answer: "Our package covers bedroom and living room dusting, washroom descaling and sanitization, kitchen cabinets and grease removal, window glass and tracks, ceiling fans, and machine floor scrubbing."
			},
			{
				question: "How much does Home Deep Cleaning cost in {city}?",
				answer: "Home Deep Cleaning charges in {city} depend on house size and whether the property is furnished or vacant. Call or WhatsApp Capital Cleaning & Maintenance at {phone} for an instant free quote."
			},
			{
				question: "Do you offer same-day Home Deep Cleaning in {city}?",
				answer: "Yes, we provide same-day and scheduled doorstep Home Deep Cleaning across {areas}, and surrounding sectors in {city} from 8:00 AM to 10:00 PM, 7 days a week."
			}
		]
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
			"Trash Removal"
		],
		faqs: [
			{
				question: "Do you offer after-hours or weekend Office Cleaning in {city}?",
				answer: "Yes, we provide flexible early morning, evening, and weekend commercial office cleaning in {city} so your daily business operations continue smoothly."
			},
			{
				question: "What is included in commercial Office Cleaning?",
				answer: "Our office cleaning covers workstation and desk sanitization, interior glass partitions, carpet vacuuming, floor mopping, washroom disinfection, and pantry cleaning."
			},
			{
				question: "How much does Office Cleaning cost in {city}?",
				answer: "Office Cleaning charges in {city} depend on square footage, workstation count, and one-time vs. scheduled service. Call or WhatsApp {phone} for a free site estimate."
			},
			{
				question: "Which commercial areas do you cover in {city}?",
				answer: "We serve offices, clinics, and commercial plazas across {areas}, and nearby business districts in {city}."
			}
		]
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
			"Fast Drying Process"
		],
		faqs: [
			{
				question: "How long does Sofa Cleaning take to dry in {city}?",
				answer: "Using our low-moisture shampoo and vacuum extraction machines, fabric and velvet sofas typically dry within 2 to 4 hours with normal room ventilation."
			},
			{
				question: "Is your sofa cleaning safe for delicate velvet, linen, and leather sofas?",
				answer: "Yes, we inspect the upholstery fabric first and use pH-neutral, fabric-safe shampoos and conditioners that remove tough stains and odors without fading or shrinking."
			},
			{
				question: "How much does Sofa Cleaning cost per seat in {city}?",
				answer: "Sofa Cleaning pricing in {city} depends on the total number of seats (5-seater, 7-seater, L-shape) and fabric type. Call or WhatsApp {phone} for an exact quote."
			},
			{
				question: "Do you provide doorstep Sofa Cleaning in {city}?",
				answer: "Yes, our mobile upholstery team provides same-day doorstep Sofa Cleaning across {areas}, and all nearby areas in {city}."
			}
		]
	},
	{
		slug: "carpet-cleaning",
		category: "Cleaning",
		title: "Carpet Cleaning",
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
			"Fast Drying Process"
		],
		faqs: [
			{
				question: "Can you clean wall-to-wall carpets at home or office in {city}?",
				answer: "Yes, our technicians perform on-site deep shampooing, rotary scrubbing, and vacuum extraction for wall-to-wall carpets and area rugs without needing to remove them."
			},
			{
				question: "Does Carpet Cleaning remove pet odors, dust mites, and deep stains?",
				answer: "Yes, our deep extraction process removes embedded dust, allergens, tea/coffee stains, and trapped odors while leaving carpets fresh and sanitized."
			},
			{
				question: "How much does Carpet Cleaning cost in {city}?",
				answer: "Carpet Cleaning rates in {city} are based on carpet dimensions (square feet) and pile type. Contact us on phone or WhatsApp at {phone} for an instant quote."
			},
			{
				question: "Do you offer same-day Carpet Cleaning in {city}?",
				answer: "Yes, we offer same-day doorstep Carpet Cleaning across {areas}, and surrounding sectors in {city}."
			}
		]
	},
	{
		slug: "mattress-cleaning",
		category: "Cleaning",
		title: "Mattress Cleaning",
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
			"Fast Drying Process"
		],
		faqs: [
			{
				question: "How do you sanitize mattresses and remove dust mites?",
				answer: "We use HEPA deep vacuuming, antibacterial shampoo/steam treatment, and high-suction stain extraction to remove dust mites, sweat stains, allergens, and odors from single and king-size mattresses."
			},
			{
				question: "How soon can we sleep on the mattress after cleaning?",
				answer: "Our high-suction extraction removes excess moisture right away, allowing the mattress to dry within 2 to 3 hours."
			},
			{
				question: "How much does Mattress Cleaning cost in {city}?",
				answer: "Mattress Cleaning pricing in {city} depends on mattress size (single, queen, or king) and single-side or both-side treatment. Call or WhatsApp {phone} for rates."
			},
			{
				question: "Which areas in {city} do you serve for Mattress Cleaning?",
				answer: "We provide doorstep Mattress Cleaning across {areas}, and nearby residential sectors in {city}."
			}
		]
	},
	{
		slug: "water-tank-cleaning",
		category: "Cleaning",
		title: "Water Tank Cleaning",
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
			"Underground & Overhead Tank Cleaning"
		],
		faqs: [
			{
				question: "How long does underground and overhead Water Tank Cleaning take in {city}?",
				answer: "Standard underground and overhead water tank cleaning takes about 60 to 90 minutes. Our multi-stage process includes sludge dewatering, high-pressure wall washing, antibacterial disinfection, and clean water rinsing."
			},
			{
				question: "Are the chemicals used for water tank disinfection safe for drinking water?",
				answer: "Yes, we use non-toxic, food-grade antibacterial disinfectants and rinse the tank thoroughly so your water supply is safe for household use immediately after service."
			},
			{
				question: "How much does Water Tank Cleaning cost in {city}?",
				answer: "Water Tank Cleaning charges in {city} depend on tank capacity (gallons/liters) and whether you need both underground and overhead tanks cleaned. Call or WhatsApp {phone} for a package price."
			},
			{
				question: "Do you offer same-day Water Tank Cleaning in {city}?",
				answer: "Yes, we provide same-day doorstep Water Tank Cleaning across {areas}, and surrounding sectors in {city}."
			}
		]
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
			"High-Efficiency Cleaning Solutions"
		],
		faqs: [
			{
				question: "How much efficiency improves after Solar Panel Cleaning in {city}?",
				answer: "Removing dust, smog buildup, and bird droppings typically restores 15% to 25% of lost solar power generation. We use soft non-abrasive brushes and clean water to protect the panel glass."
			},
			{
				question: "What is the best time of day for solar panel washing?",
				answer: "We schedule solar panel cleaning in the early morning or late afternoon when panels are cool, preventing thermal shock to the glass and ensuring streak-free drying."
			},
			{
				question: "How much does Solar Panel Cleaning cost in {city}?",
				answer: "Solar Panel Cleaning rates in {city} depend on system size (5kW, 10kW, 15kW, or commercial kW capacity) and roof access. Call or WhatsApp {phone} for an instant quote."
			},
			{
				question: "Do you clean both residential and commercial solar systems in {city}?",
				answer: "Yes, we clean residential rooftop plates and commercial solar arrays across {areas}, and nearby areas in {city}."
			}
		]
	},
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
			"Genuine Spare Parts"
		],
		faqs: [
			{
				question: "Which types of geysers and heaters do you repair in {city}?",
				answer: "Our technicians repair instant gas geysers, storage electric geysers, dual gas/electric geysers, and room gas heaters—fixing ignition issues, thermostat faults, heating elements, water pressure sensors, and gas leakages at your doorstep."
			},
			{
				question: "Do you provide genuine spare parts for instant geyser repair?",
				answer: "Yes, we carry genuine ignition kits, diaphragms, thermostats, and heating elements for major brands so most geyser repairs are completed in a single visit."
			},
			{
				question: "How much does Geyser & Heater Repair cost in {city}?",
				answer: "Service and repair charges in {city} depend on the fault diagnosis and required replacement parts. Call or WhatsApp {phone} for quick doorstep inspection."
			},
			{
				question: "Do you offer same-day Geyser Repair in {city}?",
				answer: "Yes, our technicians provide same-day doorstep Geyser & Heater Repair across {areas}, and surrounding sectors in {city}."
			}
		]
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
			"Same-Day Doorstep Service"
		],
		faqs: [
			{
				question: "What is included in your Inverter & Split AC Master Service in {city}?",
				answer: "Our AC master service includes indoor cooling coil pressure washing, outdoor condenser cleaning, drain line flushing, electrical amp check, and R410a/R22 refrigerant pressure inspection."
			},
			{
				question: "Do you offer doorstep refrigerator and deep freezer gas refilling?",
				answer: "Yes, our HVAC technicians diagnose cooling issues, compressor faults, thermostat failures, and perform leak testing and gas refilling for single-door, double-door, and inverter refrigerators at your home."
			},
			{
				question: "How much does AC service or gas refilling cost in {city}?",
				answer: "AC master service, installation, and R410a/R22 gas refilling rates in {city} depend on AC tonnage (1 Ton, 1.5 Ton, 2 Ton) and gas level needed. Call or WhatsApp {phone} for today's rates."
			},
			{
				question: "Do you provide same-day AC & Fridge Repair in {city}?",
				answer: "Yes, we offer same-day doorstep HVAC service across {areas}, and nearby areas in {city} from 8:00 AM to 10:00 PM."
			}
		]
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
			"Long-Lasting Weather Resistance"
		],
		faqs: [
			{
				question: "Can you fix bathroom or roof seepage without breaking existing tiles?",
				answer: "Yes, for minor to moderate bathroom and roof tile seepage, we apply penetrating chemical grouting and multi-layer elastomeric waterproof coatings without dismantling your floor tiles."
			},
			{
				question: "How much does Roof Heat Proofing reduce indoor room temperature?",
				answer: "Our reflective solar heat-proofing roof coating typically lowers top-floor roof surface temperatures and reduces indoor heat transfer by 4°C to 7°C during peak summer months."
			},
			{
				question: "How much does Roof & Tank Waterproofing cost per sq. ft. in {city}?",
				answer: "Waterproofing and heat-proofing rates in {city} depend on total roof/tank area in square feet and surface condition. Call or WhatsApp {phone} for a free site measurement."
			},
			{
				question: "Which areas do you serve for Waterproofing in {city}?",
				answer: "Our waterproofing team serves residential and commercial buildings across {areas}, and surrounding sectors in {city}."
			}
		]
	},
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
			"Premium Finish"
		],
		faqs: [
			{
				question: "Do you handle wall crack filling and primer before painting in {city}?",
				answer: "Yes, our painting team prepares surfaces properly with scraping, crack filling, wall putty, sanding, and primer coating before applying smooth interior or weather-resistant exterior paint."
			},
			{
				question: "Can you help with paint color selection and material estimates?",
				answer: "Yes, we provide a free site inspection in {city} to measure wall area, recommend durable paint finishes, and give an itemized labor and material quote."
			},
			{
				question: "How much does House or Office Painting cost in {city}?",
				answer: "Painting rates in {city} depend on covered wall area, paint brand/finish, and whether old paint scraping is required. Call or WhatsApp {phone} for a free inspection."
			},
			{
				question: "Which areas in {city} do you cover for Painting Services?",
				answer: "We provide interior and exterior painting across {areas}, and nearby residential and commercial areas in {city}."
			}
		]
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
			"Drain Cleaning"
		],
		faqs: [
			{
				question: "What plumbing repairs and installations do you handle in {city}?",
				answer: "Our plumbers handle concealed and open pipe leak repairs, bathroom mixer and sanitary fittings, kitchen sink blockages, water motor/pump installation, and overhead water tank float valve replacements."
			},
			{
				question: "Do you provide same-day leak repair in {city}?",
				answer: "Yes, we offer fast same-day doorstep plumbing dispatch across {city} for urgent pipe leaks, tap replacements, and drain blockages."
			},
			{
				question: "How much does a Plumber visit cost in {city}?",
				answer: "Plumbing charges in {city} depend on the repair work or fittings required. Call or WhatsApp {phone} for quick pricing and technician dispatch."
			},
			{
				question: "Which sectors and societies do you serve in {city}?",
				answer: "Our plumbers operate across {areas}, and surrounding neighborhoods in {city} 7 days a week."
			}
		]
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
			"Electrical Maintenance"
		],
		faqs: [
			{
				question: "What electrical services do you provide for homes and offices in {city}?",
				answer: "Our technicians handle short-circuit troubleshooting, DB breaker box upgrades, UPS and inverter wiring, LED lights and chandelier installation, ceiling fans, and switch/socket replacements."
			},
			{
				question: "Are your electricians available for same-day fault repair?",
				answer: "Yes, our technicians are available 7 days a week from 8:00 AM to 10:00 PM for quick electrical fault diagnosis and safe repairs in {city}."
			},
			{
				question: "How much does Electrical Repair or Wiring cost in {city}?",
				answer: "Electrical service rates in {city} depend on the fault, number of points/fixtures, and wiring length. Call or WhatsApp {phone} for an immediate estimate."
			},
			{
				question: "Which areas in {city} do you cover for Electrical Services?",
				answer: "We provide doorstep electrical maintenance across {areas}, and nearby sectors in {city}."
			}
		]
	}
];
function getServiceFaqs(service, city) {
	if (!service || !Array.isArray(service.faqs)) return [];
	const cityLabel = !city || city.slug === "" ? "Islamabad, Rawalpindi, Lahore, and Sargodha" : city.name;
	const phone = city?.phone || "0313-7332085";
	const topAreas = Array.isArray(city?.areas) ? city.areas.slice(0, 6).join(", ") : cityLabel;
	const formatText = (text) => text.replaceAll("{city}", cityLabel).replaceAll("{phone}", phone).replaceAll("{areas}", topAreas);
	return service.faqs.map((item) => ({
		question: formatText(item.question),
		answer: formatText(item.answer)
	}));
}
//#endregion
//#region src/hooks/useCityContext.js
function useCityContext() {
	const { pathname } = useLocation();
	const firstSegment = pathname.split("/")[1]?.toLowerCase();
	if (firstSegment && CITIES[firstSegment] && firstSegment !== "default") return {
		city: CITIES[firstSegment],
		basePath: `/${firstSegment}`,
		isCitySpecific: true
	};
	return {
		city: CITIES.default,
		basePath: "",
		isCitySpecific: false
	};
}
//#endregion
//#region src/components/BrandLogo.jsx
function BrandLogo({ to = "/", variant = "light" }) {
	return /* @__PURE__ */ jsx(Link, {
		to,
		className: "inline-flex items-center gap-3 group select-none",
		children: /* @__PURE__ */ jsx("img", {
			src: "/images/logo-icon.png",
			alt: "Capital Cleaning & Maintenance Logo",
			className: `h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 rounded-xl object-contain transition-transform duration-200 group-hover:scale-105 ${variant === "dark" ? "bg-white p-1 shadow-md" : "bg-white p-0.5 shadow-sm border border-blue-100"}`
		})
	});
}
//#endregion
//#region src/components/Navbar.jsx
function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();
	const { city, basePath, isCitySpecific } = useCityContext();
	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 10);
		};
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, []);
	useEffect(() => {
		setIsOpen(false);
	}, [location.pathname]);
	const handleCitySwitch = (targetSlug) => {
		const newBase = targetSlug ? `/${targetSlug}` : "";
		const subPath = isCitySpecific ? location.pathname.replace(basePath, "") : location.pathname;
		const destination = `${newBase}${subPath === "/" ? "" : subPath}` || "/";
		navigate(destination);
	};
	const linkStyle = ({ isActive }) => `relative transition font-medium ${isActive ? "text-[#1D4ED8]" : "text-gray-600"} hover:text-[#1D4ED8]`;
	return /* @__PURE__ */ jsxs(motion.nav, {
		initial: {
			y: -80,
			opacity: 0
		},
		animate: {
			y: 0,
			opacity: 1
		},
		transition: { duration: .5 },
		className: `fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/85 backdrop-blur-xl shadow-lg border-b border-white/40" : "bg-gradient-to-r from-[#EFF6FF] via-white to-[#DBEAFE] backdrop-blur-md"}`,
		"aria-label": "Main navigation",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "px-4 py-3 md:py-4 h-18 md:h-20 flex justify-between items-center max-w-7xl mx-auto",
			children: [
				/* @__PURE__ */ jsx(BrandLogo, {
					to: basePath || "/",
					variant: "light"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "hidden md:!flex items-center gap-8",
					children: [/* @__PURE__ */ jsxs("ul", {
						className: "flex gap-8 items-center text-sm lg:text-base",
						children: [
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(NavLink, {
								to: basePath || "/",
								className: linkStyle,
								end: true,
								children: "Home"
							}) }),
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(NavLink, {
								to: `${basePath}/services`,
								className: linkStyle,
								children: "Services"
							}) }),
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(NavLink, {
								to: `${basePath}/about`,
								className: linkStyle,
								children: "About"
							}) }),
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(NavLink, {
								to: `${basePath}/contact`,
								className: linkStyle,
								children: "Contact"
							}) })
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "flex items-center bg-blue-50/90 border border-blue-200 rounded-full p-1 gap-1",
						role: "group",
						"aria-label": "Select City",
						children: CITY_LIST.map((item) => {
							return /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => handleCitySwitch(item.slug),
								className: `px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${city.slug === item.slug ? "bg-[#1D4ED8] text-white shadow-sm" : "text-gray-600 hover:text-[#1D4ED8] hover:bg-white/60"}`,
								children: item.shortName
							}, item.slug);
						})
					})]
				}),
				/* @__PURE__ */ jsx("button", {
					type: "button",
					"aria-label": isOpen ? "Close navigation menu" : "Open navigation menu",
					"aria-expanded": isOpen,
					"aria-controls": "mobile-navigation",
					className: "md:hidden text-2xl p-2 focus:outline-none transition-colors duration-300 text-[#1D4ED8] hover:text-blue-700",
					onClick: () => setIsOpen(!isOpen),
					children: isOpen ? "✖" : "☰"
				})
			]
		}), /* @__PURE__ */ jsx("div", {
			id: "mobile-navigation",
			className: `md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"}`,
			children: /* @__PURE__ */ jsxs("div", {
				className: "bg-white border-t border-gray-100 px-6 py-4 space-y-4 shadow-xl text-base font-medium",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "pb-3 border-b border-gray-100",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2",
							children: "Select City"
						}), /* @__PURE__ */ jsx("div", {
							className: "flex flex-wrap gap-2",
							children: CITY_LIST.map((item) => {
								return /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => handleCitySwitch(item.slug),
									className: `px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${city.slug === item.slug ? "bg-[#1D4ED8] text-white shadow-sm" : "bg-blue-50 text-gray-700 hover:bg-blue-100"}`,
									children: item.shortName
								}, item.slug);
							})
						})]
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: basePath || "/",
						end: true,
						className: ({ isActive }) => `block transition-colors ${isActive ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-700"}`,
						children: "Home"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: `${basePath}/services`,
						className: ({ isActive }) => `block transition-colors ${isActive ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-700"}`,
						children: "Services"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: `${basePath}/about`,
						className: ({ isActive }) => `block transition-colors ${isActive ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-700"}`,
						children: "About"
					}),
					/* @__PURE__ */ jsx(NavLink, {
						to: `${basePath}/contact`,
						className: ({ isActive }) => `block transition-colors ${isActive ? "text-blue-700 font-bold" : "text-gray-600 hover:text-blue-700"}`,
						children: "Contact"
					})
				]
			})
		})]
	});
}
//#endregion
//#region src/utils/googleAds.js
/**
* Google Ads Conversion Tracking
* Account ID: AW-18165889785
*/
var trackWhatsAppConversion = () => {
	if (typeof window !== "undefined" && window.gtag) window.gtag("event", "conversion", { send_to: "AW-18165889785/WcNqCOH2xdQcEPn1ldZD" });
};
var trackCallConversion = (event) => {
	if (typeof window === "undefined" || !window.gtag) return;
	const phoneLink = event.currentTarget.href;
	let continued = false;
	const continueToCall = () => {
		if (continued) return;
		continued = true;
		window.location.href = phoneLink;
	};
	window.gtag("event", "conversion", {
		send_to: "AW-18165889785/vD4SCJmbrdQcEPn1ldZD",
		event_callback: continueToCall,
		event_timeout: 1e3
	});
	setTimeout(continueToCall, 1200);
};
var trackEmailConversion = () => {
	if (typeof window !== "undefined" && window.gtag) window.gtag("event", "conversion", { send_to: "AW-18165889785/YcigCOmPyNQcEPn1ldZD" });
};
//#endregion
//#region src/components/Footer.jsx
function Footer() {
	const { city, basePath } = useCityContext();
	const whatsappLink = `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(`Assalam-o-Alaikum Capital Cleaning & Maintenance, I need a service in ${city.name}.`)}`;
	return /* @__PURE__ */ jsx("footer", {
		className: "bg-[#111827] text-white py-12 mt-16 border-t border-gray-800",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-7xl mx-auto px-6",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "grid md:grid-cols-3 gap-10 text-center md:text-left",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col items-center md:items-start",
							children: [
								/* @__PURE__ */ jsx(BrandLogo, {
									to: basePath || "/",
									variant: "dark"
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "text-gray-400 mt-4 leading-relaxed text-sm",
									children: [
										"Professional cleaning, geyser & AC repair, and roof waterproofing services in ",
										city.name,
										". Reliable doorstep solutions for homes, apartments, offices, and commercial properties."
									]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-5 space-y-2 text-sm text-gray-400",
									children: /* @__PURE__ */ jsxs("p", {
										className: "flex items-start justify-center md:justify-start gap-2",
										children: [/* @__PURE__ */ jsx(FaMapMarkerAlt, { className: "text-blue-500 mt-1 flex-shrink-0" }), /* @__PURE__ */ jsx("span", { children: city.address })]
									})
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col items-center md:items-start",
							children: [/* @__PURE__ */ jsxs("h4", {
								className: "text-lg font-semibold text-white mb-4 border-b-2 border-blue-500 pb-1 inline-block",
								children: ["Our Services in ", city.shortName]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-left",
								children: services.map((service) => /* @__PURE__ */ jsx(Link, {
									to: `${basePath}/service/${service.slug}`,
									className: "text-gray-400 hover:text-blue-400 hover:translate-x-1 transition-all duration-300",
									children: service.title
								}, service.slug))
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col items-center md:items-start",
							children: [/* @__PURE__ */ jsxs("h4", {
								className: "text-lg font-semibold text-white mb-4 border-b-2 border-blue-500 pb-1 inline-block",
								children: [
									"Contact ",
									city.shortName,
									" Team"
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "space-y-3.5 text-sm w-full max-w-[220px] mx-auto md:mx-0",
								children: [
									/* @__PURE__ */ jsxs("a", {
										href: `tel:${city.phone.replace(/[^0-9+]/g, "")}`,
										onClick: trackCallConversion,
										className: "flex items-center gap-3 bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition duration-300 w-full",
										children: [/* @__PURE__ */ jsx(FaPhoneAlt, { className: "text-blue-400" }), /* @__PURE__ */ jsx("span", { children: city.phone })]
									}),
									/* @__PURE__ */ jsxs("a", {
										href: whatsappLink,
										target: "_blank",
										rel: "noopener noreferrer",
										onClick: trackWhatsAppConversion,
										className: "flex items-center gap-3 bg-gray-800 p-3 rounded-lg hover:bg-green-600 transition duration-300 w-full",
										children: [/* @__PURE__ */ jsx(FaWhatsapp, { className: "text-green-400 text-lg" }), /* @__PURE__ */ jsx("span", { children: "WhatsApp Us" })]
									}),
									/* @__PURE__ */ jsxs("a", {
										href: "mailto:capitalcleaningservices4@gmail.com",
										onClick: trackEmailConversion,
										className: "flex items-center gap-3 bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition duration-300 w-full",
										children: [/* @__PURE__ */ jsx(FaEnvelope, { className: "text-gray-400" }), /* @__PURE__ */ jsx("span", {
											className: "truncate",
											children: "Email Us"
										})]
									})
								]
							})]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-10 pt-6 border-t border-gray-800/80 flex flex-wrap items-center justify-center gap-3 text-xs text-gray-400",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-semibold text-gray-300 uppercase tracking-wider",
						children: "Service Areas:"
					}), CITY_LIST.map((targetCity) => /* @__PURE__ */ jsx(Link, {
						to: `/${targetCity.slug}`,
						className: `px-3 py-1 rounded-full border transition ${city.slug === targetCity.slug ? "border-blue-500 text-blue-400 bg-blue-500/10 font-semibold" : "border-gray-700 text-gray-400 hover:border-blue-500 hover:text-white"}`,
						children: targetCity.name
					}, targetCity.slug))]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 pt-6 border-t border-gray-800 text-center",
					children: [/* @__PURE__ */ jsxs("p", {
						className: "text-sm text-gray-500",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" Capital Cleaning & Maintenance. All Rights Reserved."
						]
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-xs text-gray-600 mt-1",
						children: [
							"Professional Cleaning, Repair & Waterproofing Services in",
							" ",
							city.name,
							"."
						]
					})]
				})
			]
		})
	});
}
//#endregion
//#region src/components/FloatingActions.jsx
function FloatingActions() {
	const { city } = useCityContext();
	const whatsappMessage = encodeURIComponent(`Assalam-o-Alaikum Capital Cleaning & Maintenance, I need a service in ${city.name}.`);
	return /* @__PURE__ */ jsxs(motion.div, {
		initial: {
			opacity: 0,
			scale: .5,
			y: 50
		},
		animate: {
			opacity: 1,
			scale: 1,
			y: 0
		},
		transition: {
			duration: .6,
			ease: "easeOut"
		},
		className: "fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end",
		children: [/* @__PURE__ */ jsxs(motion.a, {
			href: `tel:${city.phone.replace(/[^0-9+]/g, "")}`,
			onClick: trackCallConversion,
			whileHover: { scale: 1.15 },
			whileTap: { scale: .9 },
			animate: { y: [
				0,
				-5,
				0
			] },
			transition: {
				repeat: Infinity,
				duration: 2.5
			},
			className: "relative bg-[#2563EB] text-white p-4 rounded-full shadow-xl",
			"aria-label": `Call ${city.name} team`,
			children: [/* @__PURE__ */ jsx("span", { className: "absolute inset-0 rounded-full bg-blue-500 opacity-40 animate-ping" }), /* @__PURE__ */ jsx(FaPhoneAlt, { size: 20 })]
		}), /* @__PURE__ */ jsxs(motion.a, {
			href: `https://wa.me/${city.whatsapp}?text=${whatsappMessage}`,
			target: "_blank",
			rel: "noopener noreferrer",
			onClick: trackWhatsAppConversion,
			whileHover: { scale: 1.15 },
			whileTap: { scale: .9 },
			animate: { y: [
				0,
				-5,
				0
			] },
			transition: {
				repeat: Infinity,
				duration: 2.8
			},
			className: "relative bg-green-500 text-white p-4 rounded-full shadow-xl",
			"aria-label": `WhatsApp ${city.name} team`,
			children: [/* @__PURE__ */ jsx("span", { className: "absolute inset-0 rounded-full bg-green-400 opacity-40 animate-ping" }), /* @__PURE__ */ jsx(FaWhatsapp, { size: 22 })]
		})]
	});
}
//#endregion
//#region src/pages/NotFound.jsx
function NotFound() {
	const homePath = useLocation().pathname.startsWith("/lahore") ? "/lahore" : "/";
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs(Helmet, { children: [
		/* @__PURE__ */ jsx("title", { children: "404 - Page Not Found | Capital Cleaning & Maintenance" }),
		/* @__PURE__ */ jsx("meta", {
			name: "description",
			content: "The page you are looking for could not be found."
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "robots",
			content: "noindex, nofollow"
		})
	] }), /* @__PURE__ */ jsx("div", {
		className: "min-h-[80vh] flex items-center justify-center bg-[#F9FBFF] px-6 py-12",
		children: /* @__PURE__ */ jsxs(motion.div, {
			initial: {
				opacity: 0,
				y: 30
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: { duration: .5 },
			className: "text-center max-w-lg w-full bg-white p-10 md:p-14 rounded-3xl shadow-xl border border-gray-100",
			children: [
				/* @__PURE__ */ jsx(motion.div, {
					initial: { scale: .5 },
					animate: { scale: 1 },
					transition: {
						type: "spring",
						bounce: .5,
						duration: .8
					},
					className: "text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 drop-shadow-sm mb-4",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-2xl md:text-3xl font-bold mt-4 text-gray-900",
					children: "Page Not Found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-4 text-gray-600 text-base md:text-lg leading-relaxed",
					children: "Oops! The page you are looking for doesn't exist, has been moved, or is temporarily unavailable."
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: homePath,
					className: "inline-flex items-center justify-center gap-3 mt-8 bg-blue-600 text-white px-8 py-3.5 rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all duration-300 font-semibold text-lg w-full sm:w-auto",
					children: [/* @__PURE__ */ jsx(FaHome, { className: "text-xl" }), "Back to Home"]
				})
			]
		})
	})] });
}
//#endregion
//#region src/components/ScrollToTop.jsx
function ScrollToTop() {
	const { pathname } = useLocation();
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [pathname]);
	return null;
}
//#endregion
//#region src/components/Hero.jsx
function Hero() {
	const { city, basePath } = useCityContext();
	const slides = useMemo(() => [
		{
			slug: "home-deep-cleaning",
			category: "Deep Cleaning",
			title: "Home Deep Cleaning",
			desc: "Complete house, villa & kitchen deep sanitization with modern equipment.",
			image: "/images/house-cleaning-a-final.jpg"
		},
		{
			slug: "geyser-heater-repair",
			category: "Winter Special",
			title: "Geyser & Heater Repair",
			desc: "Instant gas & electric geyser repair, thermostat fix & installation at doorstep.",
			image: "/images/geyser-repair-after.webp"
		},
		{
			slug: "ac-fridge-repair",
			category: "HVAC & Cooling",
			title: "Inverter AC & Fridge Repair",
			desc: "Master AC service, R410a/R22 gas refilling, installation & fridge repair.",
			image: "/images/ac-repair-after.webp"
		},
		{
			slug: "waterproofing-heat-proofing",
			category: "Seepage Solution",
			title: "Roof & Tank Waterproofing",
			desc: "Permanent roof leakage chemical treatment, tank sealing & heat proofing.",
			image: "/images/waterproofing-after.webp"
		},
		{
			slug: "sofa-cleaning",
			category: "Upholstery Care",
			title: "Sofa & Carpet Cleaning",
			desc: "Deep foam shampooing & stain extraction for sofas, carpets & mattresses.",
			image: "/images/sofa-after.webp"
		},
		{
			slug: "water-tank-cleaning",
			category: "Hygienic Water",
			title: "Water Tank Cleaning",
			desc: "6-stage underground & overhead water tank sludge removal & sanitization.",
			image: "/images/water-tank-after.webp"
		},
		{
			slug: "solar-panel-cleaning",
			category: "Solar Efficiency",
			title: "Solar Panel Cleaning",
			desc: "Scratch-free soft water washing to boost solar power generation.",
			image: "/images/solar-panel-cleaning-after.webp"
		}
	], []);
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
	const whatsappUrl = `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(`Assalam-o-Alaikum Capital Cleaning & Maintenance, I want to book a service in ${city.name}.`)}`;
	return /* @__PURE__ */ jsxs("section", {
		className: "relative w-full overflow-hidden bg-gradient-to-br from-[#F0F7FF] via-white to-[#E0EEFF] py-10 md:py-16 lg:py-20 border-b border-blue-100",
		children: [
			/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl" }),
			/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl" }),
			/* @__PURE__ */ jsx("div", {
				className: "relative z-10 mx-auto max-w-7xl px-4 md:px-6",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center",
					children: [/* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 25
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { duration: .6 },
						className: "lg:col-span-6 text-center lg:text-left",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "inline-flex items-center gap-2 rounded-full bg-blue-600/10 border border-blue-200 px-4 py-1.5 text-xs md:text-sm font-bold text-blue-700 mb-5",
								children: [/* @__PURE__ */ jsx(FaMapMarkerAlt, { className: "text-blue-600" }), /* @__PURE__ */ jsxs("span", { children: ["Trusted Home & Commercial Services in ", city.name] })]
							}),
							/* @__PURE__ */ jsxs("h1", {
								className: "text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-[1.15] tracking-tight",
								children: [
									"Expert",
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "bg-gradient-to-r from-[#1D4ED8] to-[#3B82F6] bg-clip-text text-transparent",
										children: "Cleaning, Repair"
									}),
									" ",
									"& Waterproofing in",
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "underline decoration-blue-500/40 decoration-4 underline-offset-4",
										children: city.name
									})
								]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-5 text-base md:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0",
								children: [
									"From ",
									/* @__PURE__ */ jsx("strong", { children: "Home Deep, Sofa & Water Tank Cleaning" }),
									" to",
									" ",
									/* @__PURE__ */ jsx("strong", { children: "Geyser/AC Repair" }),
									" and",
									" ",
									/* @__PURE__ */ jsx("strong", { children: "Roof Waterproofing" }),
									" — verified professionals at your doorstep in ",
									city.name,
									"."
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5",
								children: [/* @__PURE__ */ jsxs("a", {
									href: whatsappUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: trackWhatsAppConversion,
									className: "w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-green-600 px-7 py-4 text-base font-bold text-white shadow-lg shadow-green-600/25 hover:bg-green-700 hover:-translate-y-0.5 transition-all duration-200",
									children: [/* @__PURE__ */ jsx(FaWhatsapp, { className: "text-xl" }), "Book on WhatsApp"]
								}), /* @__PURE__ */ jsxs("a", {
									href: `tel:${city.phone.replace(/[^0-9+]/g, "")}`,
									onClick: trackCallConversion,
									className: "w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1D4ED8] px-7 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-800 hover:-translate-y-0.5 transition-all duration-200",
									children: [
										/* @__PURE__ */ jsx(FaPhoneAlt, { className: "text-base" }),
										"Call ",
										city.phone
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-8 pt-6 border-t border-blue-100 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ jsx(FaStar, { className: "text-amber-400 text-lg mt-0.5 flex-shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
											className: "text-sm font-extrabold text-gray-900",
											children: "5.0 Rating"
										}), /* @__PURE__ */ jsx("p", {
											className: "text-xs text-gray-500",
											children: "Google Verified"
										})] })]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ jsx(FaShieldAlt, { className: "text-blue-600 text-lg mt-0.5 flex-shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
											className: "text-sm font-extrabold text-gray-900",
											children: "Trained Staff"
										}), /* @__PURE__ */ jsx("p", {
											className: "text-xs text-gray-500",
											children: "Safe & Reliable"
										})] })]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ jsx(FaCheckCircle, { className: "text-green-600 text-lg mt-0.5 flex-shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
											className: "text-sm font-extrabold text-gray-900",
											children: "Same-Day"
										}), /* @__PURE__ */ jsx("p", {
											className: "text-xs text-gray-500",
											children: "Fast Dispatch"
										})] })]
									})
								]
							}),
							Array.isArray(city.areas) && city.areas.length > 0 && /* @__PURE__ */ jsxs("div", {
								className: "mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-1.5",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-xs font-semibold text-gray-500 mr-1",
									children: "Popular Areas:"
								}), city.areas.slice(0, 5).map((area, idx) => /* @__PURE__ */ jsx("span", {
									className: "rounded-md bg-white border border-gray-200 px-2.5 py-0.5 text-[11px] font-medium text-gray-700 shadow-2xs",
									children: area
								}, idx))]
							})
						]
					}), /* @__PURE__ */ jsx(motion.div, {
						initial: {
							opacity: 0,
							scale: .96
						},
						animate: {
							opacity: 1,
							scale: 1
						},
						transition: {
							duration: .6,
							delay: .1
						},
						className: "lg:col-span-6 relative",
						children: /* @__PURE__ */ jsxs("div", {
							className: "relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-900",
							children: [
								/* @__PURE__ */ jsx(AnimatePresence, {
									mode: "wait",
									children: /* @__PURE__ */ jsxs(motion.div, {
										initial: {
											opacity: 0,
											scale: 1.04
										},
										animate: {
											opacity: 1,
											scale: 1
										},
										exit: { opacity: 0 },
										transition: {
											duration: .45,
											ease: "easeOut"
										},
										className: "relative",
										children: [
											/* @__PURE__ */ jsx("img", {
												src: slides[current].image,
												alt: `${slides[current].title} in ${city.name}`,
												fetchPriority: current === 0 ? "high" : "auto",
												className: "block h-[330px] sm:h-[420px] lg:h-[460px] w-full object-cover"
											}),
											/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/35 to-transparent" }),
											/* @__PURE__ */ jsxs("div", {
												className: "absolute top-4 left-4 flex items-center gap-2",
												children: [/* @__PURE__ */ jsx("span", {
													className: "rounded-full bg-blue-600/95 backdrop-blur-md px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md",
													children: slides[current].category
												}), /* @__PURE__ */ jsx("span", {
													className: "rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-gray-900 shadow-md",
													children: city.shortName
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "absolute bottom-0 left-0 right-0 p-5 pb-12 sm:p-7 sm:pb-14 text-left",
												children: [
													/* @__PURE__ */ jsx("h2", {
														className: "text-xl sm:text-2xl lg:text-3xl font-extrabold text-white",
														children: slides[current].title
													}),
													/* @__PURE__ */ jsx("p", {
														className: "mt-1.5 text-sm text-gray-200 line-clamp-2 max-w-md",
														children: slides[current].desc
													}),
													/* @__PURE__ */ jsxs(Link, {
														to: `${basePath}/service/${slides[current].slug}`,
														className: "mt-4 inline-flex items-center gap-2 rounded-lg bg-white/95 px-4 py-2 text-xs sm:text-sm font-bold text-blue-700 shadow hover:bg-blue-600 hover:text-white transition-colors",
														children: [
															"View ",
															slides[current].title,
															/* @__PURE__ */ jsx(FaArrowRight, { className: "text-xs" })
														]
													})
												]
											})
										]
									}, current)
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: prevSlide,
									"aria-label": "Previous service",
									className: "absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-gray-900 shadow-lg transition hover:bg-blue-600 hover:text-white cursor-pointer",
									children: "❮"
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: nextSlide,
									"aria-label": "Next service",
									className: "absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-gray-900 shadow-lg transition hover:bg-blue-600 hover:text-white cursor-pointer",
									children: "❯"
								}),
								/* @__PURE__ */ jsx("div", {
									className: "absolute bottom-4 left-5 sm:left-7 flex items-center gap-2",
									children: slides.map((slide, index) => /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setCurrent(index),
										"aria-label": `Show ${slide.title}`,
										"aria-current": current === index ? "true" : void 0,
										className: `h-2 rounded-full transition-all duration-300 cursor-pointer ${current === index ? "w-8 bg-blue-500" : "w-2 bg-white/60 hover:bg-white"}`
									}, slide.slug))
								})
							]
						})
					})]
				})
			})
		]
	});
}
//#endregion
//#region src/components/seo/SEO.jsx
function buildDefaultFaqs(city, currentService, formattedPhone) {
	const cityLabel = city.slug === "" ? "Islamabad, Rawalpindi, Lahore, and Sargodha" : city.name;
	const topAreas = Array.isArray(city.areas) ? city.areas.slice(0, 5).join(", ") : cityLabel;
	if (currentService) return [
		{
			question: `How much does ${currentService.title} cost in ${cityLabel}?`,
			answer: `${currentService.title} charges in ${cityLabel} depend on property size, condition, and scope of work. Call or WhatsApp Capital Cleaning & Maintenance at ${formattedPhone} (${city.phone}) for an instant free quote.`
		},
		{
			question: `Do you offer same-day ${currentService.title} in ${cityLabel}?`,
			answer: `Yes, our technicians provide same-day and scheduled doorstep ${currentService.title} across ${topAreas}, and all nearby sectors in ${cityLabel}.`
		},
		{
			question: `What is included in your ${currentService.title} service?`,
			answer: `Our ${currentService.title} service covers ${currentService.features.join(", ")} using professional equipment and safe materials.`
		}
	];
	return [
		{
			question: `What cleaning and maintenance services do you offer in ${cityLabel}?`,
			answer: `Capital Cleaning & Maintenance provides home deep cleaning, office cleaning, sofa, carpet & mattress cleaning, underground & overhead water tank cleaning, solar panel cleaning, geyser & heater repair, AC & refrigerator repair, roof waterproofing, painting, plumbing, and electrical services in ${cityLabel}.`
		},
		{
			question: `How can I book a service with Capital Cleaning & Maintenance in ${cityLabel}?`,
			answer: `You can book online at www.capitalcleaning.site or call/WhatsApp us at ${city.phone} (${formattedPhone}) between 8:00 AM and 10:00 PM, 7 days a week.`
		},
		{
			question: `Which areas do you serve in ${cityLabel}?`,
			answer: `We provide doorstep service across ${topAreas}, and surrounding residential and commercial areas in ${cityLabel}.`
		}
	];
}
function SEO({ title, description, keywords, url, image, faqs = null }) {
	const location = useLocation();
	const { slug } = useParams();
	const { city } = useCityContext();
	const finalTitle = title || city.seoTitle || `Capital Cleaning & Maintenance | ${city.name}`;
	const finalDescription = description || city.seoDescription || `Professional cleaning, geyser & AC repair, and roof waterproofing services in ${city.name}.`;
	const baseUrl = "https://www.capitalcleaning.site";
	const cleanPath = location.pathname === "/" ? "/" : location.pathname.replace(/\/+$/, "");
	const canonicalUrl = url ? url.replace("https://capitalcleaning.site", baseUrl) : `${baseUrl}${cleanPath}`;
	useEffect(() => {
		document.title = finalTitle;
		const metaDesc = document.querySelector("meta[name=\"description\"]");
		if (metaDesc) metaDesc.setAttribute("content", finalDescription);
	}, [
		finalTitle,
		finalDescription,
		location.pathname
	]);
	const ogImage = image ? image.startsWith("http") ? image.replace("https://capitalcleaning.site", baseUrl) : `${baseUrl}${image}` : `${baseUrl}/images/logo-icon.png`;
	const currentService = slug ? services.find((item) => item.slug === slug) || null : null;
	const baseCities = city.slug === "islamabad" ? [{
		"@type": "City",
		name: "Islamabad"
	}] : city.slug === "rawalpindi" ? [{
		"@type": "City",
		name: "Rawalpindi"
	}] : city.slug === "lahore" ? [{
		"@type": "City",
		name: "Lahore"
	}] : city.slug === "sargodha" ? [{
		"@type": "City",
		name: "Sargodha"
	}] : [
		{
			"@type": "City",
			name: "Islamabad"
		},
		{
			"@type": "City",
			name: "Rawalpindi"
		},
		{
			"@type": "City",
			name: "Lahore"
		},
		{
			"@type": "City",
			name: "Sargodha"
		}
	];
	const sectorPlaces = city.slug && Array.isArray(city.areas) ? city.areas.map((area) => ({
		"@type": "Place",
		name: `${area}, ${city.name}`
	})) : [];
	const schemaAreaServed = [...baseCities, ...sectorPlaces];
	const addressLocality = city.slug === "rawalpindi" ? "Rawalpindi" : city.slug === "lahore" ? "Lahore" : city.slug === "sargodha" ? "Sargodha" : "Islamabad";
	const addressRegion = city.slug === "rawalpindi" || city.slug === "lahore" || city.slug === "sargodha" ? "Punjab" : "Islamabad Capital Territory";
	const formattedPhone = `+${city.whatsapp}`;
	const serviceName = finalTitle?.split(" | ")[0] || finalTitle;
	const localBusinessSchema = {
		"@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
		"@id": `${baseUrl}/#business`,
		name: "Capital Cleaning & Maintenance",
		image: `${baseUrl}/images/logo-icon.png`,
		logo: {
			"@type": "ImageObject",
			url: `${baseUrl}/images/logo-icon.png`
		},
		url: baseUrl,
		telephone: formattedPhone,
		email: city.email || "info@capitalcleaning.site",
		priceRange: "PKR",
		founder: {
			"@type": "Person",
			name: "Irfan Haider"
		},
		address: {
			"@type": "PostalAddress",
			streetAddress: city.address,
			addressLocality,
			addressRegion,
			addressCountry: "PK"
		},
		areaServed: schemaAreaServed,
		openingHoursSpecification: [{
			"@type": "OpeningHoursSpecification",
			dayOfWeek: [
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday",
				"Sunday"
			],
			opens: "08:00",
			closes: "22:00"
		}],
		hasOfferCatalog: {
			"@type": "OfferCatalog",
			name: "Cleaning, Appliance Repair & Maintenance Services",
			itemListElement: services.map((item) => ({
				"@type": "Offer",
				itemOffered: {
					"@type": "Service",
					name: item.title,
					url: `${baseUrl}${city.slug ? `/${city.slug}` : ""}/service/${item.slug}`
				}
			}))
		}
	};
	const serviceSchema = currentService ? {
		"@type": "Service",
		"@id": `${canonicalUrl}#service`,
		name: serviceName,
		description: finalDescription,
		url: canonicalUrl,
		image: ogImage,
		serviceType: currentService.title,
		category: currentService.category,
		areaServed: schemaAreaServed,
		provider: { "@id": `${baseUrl}/#business` }
	} : null;
	const activeFaqs = Array.isArray(faqs) && faqs.length > 0 ? faqs : buildDefaultFaqs(city, currentService, formattedPhone);
	const faqSchema = {
		"@type": "FAQPage",
		"@id": `${canonicalUrl}#faq`,
		mainEntity: activeFaqs.map((faq) => ({
			"@type": "Question",
			name: faq.question,
			acceptedAnswer: {
				"@type": "Answer",
				text: faq.answer
			}
		}))
	};
	const schemaGraph = {
		"@context": "https://schema.org",
		"@graph": [
			localBusinessSchema,
			...serviceSchema ? [serviceSchema] : [],
			faqSchema
		]
	};
	return /* @__PURE__ */ jsxs(Helmet, { children: [
		/* @__PURE__ */ jsx("title", { children: finalTitle }),
		/* @__PURE__ */ jsx("meta", {
			name: "author",
			content: "Capital Cleaning & Maintenance"
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "description",
			content: finalDescription
		}),
		keywords && /* @__PURE__ */ jsx("meta", {
			name: "keywords",
			content: keywords
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "robots",
			content: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "theme-color",
			content: "#1D4ED8"
		}),
		/* @__PURE__ */ jsx("link", {
			rel: "canonical",
			href: canonicalUrl
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "geo.region",
			content: "PK"
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "geo.placename",
			content: city.name
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:type",
			content: "website"
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:title",
			content: finalTitle
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:description",
			content: finalDescription
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:url",
			content: canonicalUrl
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:image",
			content: ogImage
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:image:alt",
			content: `${serviceName} in ${city.name}`
		}),
		/* @__PURE__ */ jsx("meta", {
			property: "og:site_name",
			content: "Capital Cleaning & Maintenance"
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:card",
			content: "summary_large_image"
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:title",
			content: finalTitle
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:description",
			content: finalDescription
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:image",
			content: ogImage
		}),
		/* @__PURE__ */ jsx("meta", {
			name: "twitter:image:alt",
			content: `${serviceName} in ${city.name}`
		}),
		/* @__PURE__ */ jsx("script", {
			type: "application/ld+json",
			children: JSON.stringify(schemaGraph)
		})
	] }, canonicalUrl);
}
//#endregion
//#region src/pages/ServicesPage.jsx
var SERVICE_ICONS = {
	"home-deep-cleaning": /* @__PURE__ */ jsx(FaHome, {}),
	"office-cleaning": /* @__PURE__ */ jsx(FaBuilding, {}),
	"sofa-cleaning": /* @__PURE__ */ jsx(FaCouch, {}),
	"mattress-cleaning": /* @__PURE__ */ jsx(FaBed, {}),
	"carpet-cleaning": /* @__PURE__ */ jsx(FaRug, {}),
	"water-tank-cleaning": /* @__PURE__ */ jsx(FaWater, {}),
	"solar-panel-cleaning": /* @__PURE__ */ jsx(FaSolarPanel, {}),
	"geyser-heater-repair": /* @__PURE__ */ jsx(FaFire, {}),
	"ac-fridge-repair": /* @__PURE__ */ jsx(FaSnowflake, {}),
	"waterproofing-heat-proofing": /* @__PURE__ */ jsx(FaShieldAlt, {}),
	painting: /* @__PURE__ */ jsx(FaPaintBrush, {}),
	plumbing: /* @__PURE__ */ jsx(FaWrench, {}),
	electrical: /* @__PURE__ */ jsx(FaBolt, {})
};
function ImageSlider({ images, service, city, basePath }) {
	const [index, setIndex] = useState(0);
	useEffect(() => {
		if (!images || images.length <= 1) return;
		const interval = setInterval(() => {
			setIndex((prev) => (prev + 1) % images.length);
		}, 2500);
		return () => clearInterval(interval);
	}, [images]);
	return /* @__PURE__ */ jsxs("div", {
		className: "relative overflow-hidden rounded-t-3xl h-44 group",
		children: [/* @__PURE__ */ jsx(Link, {
			to: `${basePath}/service/${service.slug}`,
			"aria-label": `View ${service.title} in ${city.name}`,
			className: "block h-full",
			children: /* @__PURE__ */ jsx(motion.div, {
				className: "flex h-full",
				animate: { x: `-${index * 100}%` },
				transition: {
					duration: .7,
					ease: "easeInOut"
				},
				children: images.map((img, i) => /* @__PURE__ */ jsxs("div", {
					className: "w-full flex-shrink-0 relative",
					children: [/* @__PURE__ */ jsx("img", {
						src: img,
						alt: `${service.title} in ${city.name}`,
						loading: "lazy",
						className: "w-full h-44 object-cover transition-transform duration-700 group-hover:scale-105"
					}), /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" })]
				}, i))
			})
		}), /* @__PURE__ */ jsx("div", {
			className: "absolute top-3 left-3 bg-blue-600/90 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full pointer-events-none shadow-sm",
			children: "Before / After"
		})]
	});
}
function ServicesPage() {
	const location = useLocation();
	const { city, basePath } = useCityContext();
	const isStandaloneServicesPage = location.pathname.endsWith("/services");
	const whatsappLink = (serviceTitle) => `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(`Assalam-o-Alaikum Capital Cleaning & Maintenance, I want to book ${serviceTitle} service in ${city.name}.`)}`;
	return /* @__PURE__ */ jsxs(Fragment, { children: [isStandaloneServicesPage && /* @__PURE__ */ jsx(SEO, {
		title: `Our Services in ${city.name} | Capital Cleaning & Maintenance`,
		description: `Explore professional cleaning, geyser & AC repair, and roof waterproofing services in ${city.name} including home deep cleaning, sofa cleaning, water tank cleaning, painting, plumbing, and electrical services.`,
		keywords: `cleaning services ${city.name}, geyser repair ${city.name}, ac repair ${city.name}, waterproofing ${city.name}, deep cleaning, sofa cleaning, painting, plumbing`,
		url: `https://capitalcleaning.site${location.pathname}`
	}), /* @__PURE__ */ jsx("section", {
		className: "py-16 md:py-20 bg-gradient-to-b from-[#EFF6FF] to-white",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-7xl mx-auto px-4 md:px-6",
			children: [
				/* @__PURE__ */ jsxs(motion.div, {
					initial: {
						opacity: 0,
						y: 20
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					viewport: { once: true },
					className: "text-center mb-12 md:mb-16",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "text-blue-600 font-semibold tracking-wider uppercase text-sm mb-2 block",
							children: "What We Offer"
						}),
						/* @__PURE__ */ jsxs("h1", {
							className: "text-3xl md:text-5xl font-extrabold text-[#111827]",
							children: [
								"Our Professional ",
								/* @__PURE__ */ jsx("span", {
									className: "text-blue-600",
									children: "Services"
								}),
								" ",
								"in ",
								city.name
							]
						}),
						/* @__PURE__ */ jsx("div", { className: "w-24 h-1.5 bg-blue-600 mx-auto mt-6 rounded-full" })
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",
					children: services.map((service, index) => {
						const targetPath = `${basePath}/service/${service.slug}`;
						const sliderImages = service.before && service.after ? [service.before, service.after] : [service.hero];
						return /* @__PURE__ */ jsxs(motion.div, {
							initial: {
								opacity: 0,
								y: 40
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: true,
								amount: .1
							},
							transition: {
								delay: index % 3 * .1,
								duration: .5
							},
							whileHover: { y: -5 },
							className: "bg-white rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.15)] overflow-hidden border border-gray-50 transition-all duration-300 flex flex-col h-full group",
							children: [/* @__PURE__ */ jsx(ImageSlider, {
								images: sliderImages,
								service,
								city,
								basePath
							}), /* @__PURE__ */ jsxs("div", {
								className: "p-6 md:p-8 flex flex-col flex-grow text-center",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "text-blue-600 text-4xl flex justify-center mb-4 transform group-hover:scale-110 transition-transform duration-300",
										children: SERVICE_ICONS[service.slug] || /* @__PURE__ */ jsx(FaHome, {})
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "font-bold text-xl text-gray-900 mb-3",
										children: /* @__PURE__ */ jsx(Link, {
											to: targetPath,
											className: "hover:text-blue-600 transition-colors",
											children: service.title
										})
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-gray-600 text-sm leading-relaxed flex-grow",
										children: service.desc
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-6 flex flex-col gap-3",
										children: [/* @__PURE__ */ jsx("a", {
											href: whatsappLink(service.title),
											onClick: trackWhatsAppConversion,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "w-full bg-blue-600 text-white font-semibold py-3.5 rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2",
											children: "Book Now 🚀"
										}), /* @__PURE__ */ jsx(Link, {
											to: targetPath,
											className: "text-gray-500 text-sm font-medium hover:text-blue-600 transition-colors py-2",
											children: "View Details →"
										})]
									})
								]
							})]
						}, service.slug);
					})
				}),
				!isStandaloneServicesPage && /* @__PURE__ */ jsx("div", {
					className: "mt-16 text-center",
					children: /* @__PURE__ */ jsx(Link, {
						to: `${basePath}/services`,
						className: "inline-flex items-center justify-center bg-white border-2 border-blue-600 text-blue-600 px-8 py-3.5 rounded-xl font-bold hover:bg-blue-600 hover:text-white hover:shadow-lg transition-all duration-300",
						children: "View All Services"
					})
				})
			]
		})
	})] });
}
//#endregion
//#region src/components/Testimonials.jsx
function Testimonials() {
	const reviews = [
		{
			name: "Sarah Khan",
			text: "Amazing service! My house looks spotless. Highly recommended.",
			date: "2 weeks ago",
			rating: 5
		},
		{
			name: "John Smith",
			text: "Very professional team. On time and excellent cleaning quality.",
			date: "1 month ago",
			rating: 5
		},
		{
			name: "Ali Ahmed",
			text: "Affordable and reliable service. Will book again for sure!",
			date: "3 months ago",
			rating: 5
		}
	];
	const renderStars = (rating) => {
		return Array.from({ length: 5 }).map((_, index) => /* @__PURE__ */ jsx(FaStar, { className: index < rating ? "text-yellow-400" : "text-gray-300" }, index));
	};
	return /* @__PURE__ */ jsx("section", {
		className: "bg-white py-16",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-7xl mx-auto px-6 text-center",
			children: [
				/* @__PURE__ */ jsxs(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					whileInView: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .5 },
					viewport: { once: true },
					children: [/* @__PURE__ */ jsx("div", {
						className: "flex justify-center items-center gap-3 mb-2",
						children: /* @__PURE__ */ jsx("h2", {
							className: "text-3xl md:text-4xl font-bold text-gray-900",
							children: "What Our Clients Say"
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex justify-center items-center gap-2 mt-3",
						children: [
							/* @__PURE__ */ jsx("span", {
								className: "text-gray-700 font-medium",
								children: "Excellent"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex text-lg",
								children: renderStars(5)
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-gray-500 text-sm",
								children: "Based on Google Reviews"
							})
						]
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid md:grid-cols-3 gap-6 mt-12",
					children: reviews.map((item, index) => /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							y: 40
						},
						whileInView: {
							opacity: 1,
							y: 0
						},
						transition: { delay: index * .2 },
						viewport: { once: true },
						className: "bg-white border border-gray-100 p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.12)] transition duration-300 text-left flex flex-col h-full",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex justify-between items-start mb-4",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx("div", {
										className: "w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg",
										children: item.name.charAt(0)
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
										className: "font-semibold text-gray-900 leading-tight",
										children: item.name
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs text-gray-500 mt-0.5",
										children: item.date
									})] })]
								}), /* @__PURE__ */ jsx(FaGoogle, { className: "text-blue-500 text-xl" })]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "flex mb-3 text-sm",
								children: renderStars(item.rating)
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "text-gray-700 text-sm leading-relaxed flex-grow",
								children: [
									"\"",
									item.text,
									"\""
								]
							})
						]
					}, index))
				}),
				/* @__PURE__ */ jsx(motion.div, {
					initial: { opacity: 0 },
					whileInView: { opacity: 1 },
					transition: { delay: .8 },
					viewport: { once: true },
					className: "mt-10",
					children: /* @__PURE__ */ jsxs("a", {
						href: "https://www.google.com/search?kgmid=%2Fg%2F11njr4nbkh&hl=en-PK&q=Capital%20Cleaning%20%26%20Maintenance%20Services&shem=epsd1%2Cesd2e%2Cltae%2Crimspwouoe%2Csdpie&shndl=30&source=sh%2Fx%2Floc%2Fosrp%2Fm5%2F1&kgs=1771ff6de7af2727",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 bg-blue-50 text-blue-600 font-semibold px-6 py-2.5 rounded-full hover:bg-blue-100 transition",
						children: [/* @__PURE__ */ jsx(FaGoogle, {}), " Read all reviews on Google"]
					})
				})
			]
		})
	});
}
//#endregion
//#region src/pages/Home.jsx
function Home() {
	const { city, basePath } = useCityContext();
	const getServicePath = (slug) => `${basePath}/service/${slug}`;
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(SEO, { keywords: city.slug === "" ? "Capital Cleaning & Maintenance, home deep cleaning Pakistan, sofa cleaning Islamabad, geyser repair Rawalpindi, AC repair Lahore, roof waterproofing Sargodha" : `cleaning services ${city.name}, geyser repair ${city.name}, ac repair ${city.name}, roof waterproofing ${city.name}, home deep cleaning ${city.name}, sofa cleaning ${city.name}, water tank cleaning ${city.name}, solar panel cleaning ${city.name}` }),
		/* @__PURE__ */ jsx(Hero, {}),
		/* @__PURE__ */ jsx(ServicesPage, {}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-blue-50 px-4 py-10",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl",
				children: [
					/* @__PURE__ */ jsxs("h2", {
						className: "mb-6 text-center text-2xl font-bold text-gray-900 md:text-3xl",
						children: ["Our Professional Services in ", city.name]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
						children: services.map((service) => /* @__PURE__ */ jsx(Link, {
							to: getServicePath(service.slug),
							className: "rounded-lg bg-white px-4 py-3 text-center text-sm font-medium text-blue-700 shadow-sm transition hover:bg-blue-700 hover:text-white flex items-center justify-center",
							children: service.title
						}, service.slug))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 pt-6 border-t border-blue-200/60 flex flex-wrap items-center justify-center gap-3 text-sm",
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-semibold text-gray-700",
							children: "Select Your City:"
						}), CITY_LIST.map((targetCity) => /* @__PURE__ */ jsx(Link, {
							to: `/${targetCity.slug}`,
							className: `px-4 py-1.5 rounded-full font-semibold transition ${city.slug === targetCity.slug ? "bg-blue-700 text-white shadow-sm" : "bg-white text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white"}`,
							children: targetCity.name
						}, targetCity.slug))]
					})
				]
			})
		}),
		/* @__PURE__ */ jsx(Testimonials, {})
	] });
}
//#endregion
//#region src/pages/ContectUs.jsx
var ContactUs = () => {
	const { city, basePath } = useCityContext();
	const whatsappLink = `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(`Assalam-o-Alaikum Capital Cleaning & Maintenance, I want to book a service in ${city.name}.`)}`;
	const mapSrc = `https://maps.google.com/maps?q=${city.slug === "" || city.slug === "islamabad" ? "G-11%20Islamabad" : encodeURIComponent(city.name)}&t=&z=${city.slug === "" ? "11" : "12"}&ie=UTF8&iwloc=&output=embed`;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(SEO, {
		title: `Contact Us | Capital Cleaning & Maintenance ${city.name}`,
		description: `Contact Capital Cleaning & Maintenance for Home Deep Cleaning, Sofa Cleaning, Geyser & AC Repair, and Roof Waterproofing in ${city.name}. Call ${city.phone} for same-day service.`,
		keywords: `Contact Cleaning Services ${city.name}, Geyser Repair ${city.name}, AC Repair ${city.name}, Waterproofing ${city.name}, Sofa Cleaning ${city.name}`
	}), /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50 px-4 py-12",
		children: [/* @__PURE__ */ jsxs(motion.div, {
			initial: {
				opacity: 0,
				y: 40
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: { duration: .5 },
			className: "max-w-4xl mx-auto text-center mb-12",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight",
					children: "Capital Cleaning & Maintenance Services"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-blue-600 font-semibold mt-2 text-lg",
					children: city.name
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "text-gray-600 mt-5 text-lg leading-8",
					children: [
						"Providing top-tier Home Deep Cleaning, Office Cleaning, Sofa & Carpet Cleaning, Water Tank & Solar Panel Cleaning, Geyser & AC Repair, and Roof Waterproofing Services in ",
						city.name,
						"."
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap justify-center gap-4 mt-8",
					children: [/* @__PURE__ */ jsxs("a", {
						href: whatsappLink,
						target: "_blank",
						rel: "noopener noreferrer",
						onClick: trackWhatsAppConversion,
						"aria-label": "Contact us on WhatsApp",
						className: "bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-3 transition",
						children: [/* @__PURE__ */ jsx(FaWhatsapp, { className: "text-xl" }), " WhatsApp Now"]
					}), /* @__PURE__ */ jsxs("a", {
						href: `tel:${city.phone.replace(/[^0-9+]/g, "")}`,
						onClick: trackCallConversion,
						"aria-label": "Call us directly",
						className: "bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-3 transition",
						children: [
							/* @__PURE__ */ jsx(FaPhoneAlt, {}),
							" Call: ",
							city.phone
						]
					})]
				})
			]
		}), /* @__PURE__ */ jsxs(motion.div, {
			initial: {
				opacity: 0,
				scale: .97
			},
			whileInView: {
				opacity: 1,
				scale: 1
			},
			transition: { duration: .4 },
			viewport: { once: true },
			className: "max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 bg-white rounded-3xl shadow-xl p-6 md:p-8",
			children: [/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx("h2", {
					className: "text-3xl font-bold text-gray-800 mb-6",
					children: "Get in Touch"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-start gap-4 bg-gray-50 rounded-xl p-4",
							children: [/* @__PURE__ */ jsx(FaBuilding, { className: "text-blue-600 mt-1 text-xl flex-shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "font-semibold text-gray-900",
								children: "Office / Service Hub"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-gray-600 text-sm mt-0.5",
								children: city.address
							})] })]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-start gap-4 bg-gray-50 rounded-xl p-4",
							children: [/* @__PURE__ */ jsx(FaMapMarkerAlt, { className: "text-blue-600 mt-1 text-xl flex-shrink-0" }), /* @__PURE__ */ jsxs("div", {
								className: "w-full",
								children: [/* @__PURE__ */ jsxs("h3", {
									className: "font-semibold text-lg mb-2 text-gray-900",
									children: ["Service Areas in ", city.name]
								}), /* @__PURE__ */ jsx("ul", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-gray-600",
									children: Array.isArray(city.areas) && city.areas.map((area, index) => /* @__PURE__ */ jsxs("li", {
										className: "flex items-center gap-1.5",
										children: [/* @__PURE__ */ jsx("span", {
											className: "text-blue-600 font-bold",
											children: "✓"
										}), /* @__PURE__ */ jsx("span", { children: area })]
									}, index))
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("a", {
							href: `tel:${city.phone.replace(/[^0-9+]/g, "")}`,
							onClick: trackCallConversion,
							className: "flex items-start gap-4 bg-gray-50 rounded-xl p-4 hover:bg-blue-50 transition",
							children: [/* @__PURE__ */ jsx(FaPhoneAlt, { className: "text-blue-600 mt-1 text-xl flex-shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "font-semibold",
								children: "Phone Number"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-gray-600",
								children: city.phone
							})] })]
						}),
						/* @__PURE__ */ jsxs("a", {
							href: "mailto:capitalcleaningservices4@gmail.com",
							onClick: trackEmailConversion,
							className: "flex items-start gap-4 bg-gray-50 rounded-xl p-4 hover:bg-blue-50 transition",
							children: [/* @__PURE__ */ jsx(FaEnvelope, { className: "text-blue-600 mt-1 text-xl flex-shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "font-semibold",
								children: "Email Address"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-gray-600 break-all",
								children: "capitalcleaningservices4@gmail.com"
							})] })]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-start gap-4 bg-gray-50 rounded-xl p-4",
							children: [/* @__PURE__ */ jsx(FaClock, { className: "text-blue-600 mt-1 text-xl flex-shrink-0" }), /* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h3", {
									className: "font-semibold",
									children: "Working Hours"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-gray-600",
									children: "Monday - Sunday"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-gray-600",
									children: "9:00 AM - 9:00 PM"
								})
							] })]
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 bg-blue-600 text-white rounded-2xl p-6 shadow-md",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "text-xl font-bold mb-4",
						children: "Why Choose Us?"
					}), /* @__PURE__ */ jsxs("ul", {
						className: "space-y-2 text-blue-50",
						children: [
							/* @__PURE__ */ jsx("li", { children: "✔ Experienced Cleaning & Repair Professionals" }),
							/* @__PURE__ */ jsx("li", { children: "✔ Same Day Service Available" }),
							/* @__PURE__ */ jsx("li", { children: "✔ Affordable & Transparent Pricing" }),
							/* @__PURE__ */ jsx("li", { children: "✔ Eco-Friendly Cleaning & Waterproofing Products" }),
							/* @__PURE__ */ jsx("li", { children: "✔ Residential & Commercial Services" })
						]
					})]
				})
			] }), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-col h-full",
				children: [
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h2", {
						className: "text-3xl font-bold text-gray-800 mb-6",
						children: ["Our Services in ", city.shortName]
					}), /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: services.map((service) => /* @__PURE__ */ jsxs(Link, {
							to: `${basePath}/service/${service.slug}`,
							className: "group bg-blue-50 rounded-xl p-4 font-medium text-gray-700 hover:bg-blue-100 hover:text-blue-700 transition flex items-center justify-between",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "truncate",
								children: ["✓ ", service.title]
							}), /* @__PURE__ */ jsx(FaArrowRight, { className: "text-blue-500 text-sm opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition" })]
						}, service.slug))
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex-grow",
						children: [/* @__PURE__ */ jsxs("h3", {
							className: "text-xl font-bold text-gray-800 mb-4",
							children: [
								"Our Service Area (",
								city.name,
								")"
							]
						}), /* @__PURE__ */ jsx("iframe", {
							title: `Capital Cleaning & Maintenance Service Area - ${city.name}`,
							src: mapSrc,
							className: "w-full h-64 md:h-72 rounded-2xl border shadow-sm",
							loading: "lazy",
							allowFullScreen: true
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-center text-white shadow-md",
						children: [
							/* @__PURE__ */ jsx("h2", {
								className: "text-2xl md:text-3xl font-bold",
								children: "Need Professional Service?"
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-2 text-blue-100",
								children: [
									"Contact our expert team today for cleaning, repair, and waterproofing services in ",
									city.name,
									"."
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap justify-center gap-4 mt-6",
								children: [/* @__PURE__ */ jsxs("a", {
									href: whatsappLink,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: trackWhatsAppConversion,
									className: "bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition",
									children: [/* @__PURE__ */ jsx(FaWhatsapp, { className: "text-xl" }), " Chat on WhatsApp"]
								}), /* @__PURE__ */ jsxs("a", {
									href: `tel:${city.phone.replace(/[^0-9+]/g, "")}`,
									onClick: trackCallConversion,
									className: "bg-white text-blue-700 hover:bg-gray-100 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition",
									children: [/* @__PURE__ */ jsx(FaPhoneAlt, {}), " Call Now"]
								})]
							})
						]
					})
				]
			})]
		})]
	})] });
};
//#endregion
//#region src/pages/AboutUs.jsx
var AboutUs = () => {
	const { city, basePath } = useCityContext();
	const whatsappLink = `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(`Assalam-o-Alaikum Capital Cleaning & Maintenance, I want to book a service in ${city.name}.`)}`;
	const areasText = Array.isArray(city.areas) ? city.areas.join(", ") : city.areas;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(SEO, {
		title: `About Capital Cleaning & Maintenance | ${city.name}`,
		description: `Learn about Capital Cleaning & Maintenance. We provide professional cleaning, geyser & AC repair, and roof waterproofing services in ${city.name}, covering ${areasText}.`,
		keywords: `About Capital Cleaning, cleaning company ${city.name}, geyser repair ${city.name}, ac repair ${city.name}, waterproofing ${city.name}, sofa cleaning ${city.name}, home deep cleaning ${city.name}`
	}), /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen bg-[#F9FBFF] px-4 py-12",
		children: [/* @__PURE__ */ jsxs(motion.div, {
			initial: {
				opacity: 0,
				y: 40
			},
			animate: {
				opacity: 1,
				y: 0
			},
			transition: { duration: .6 },
			className: "max-w-5xl mx-auto text-center mb-12",
			children: [/* @__PURE__ */ jsxs("h1", {
				className: "text-4xl md:text-5xl font-extrabold text-[#111827]",
				children: [
					"About",
					" ",
					/* @__PURE__ */ jsx("span", {
						className: "text-[#1D4ED8]",
						children: "Capital Cleaning & Maintenance"
					})
				]
			}), /* @__PURE__ */ jsxs("p", {
				className: "text-gray-600 mt-5 text-lg leading-relaxed",
				children: [
					"Professional Cleaning, Repair & Waterproofing Services in",
					" ",
					city.name,
					". We provide reliable doorstep solutions for homes, apartments, offices, and commercial properties."
				]
			})]
		}), /* @__PURE__ */ jsxs(motion.div, {
			initial: {
				opacity: 0,
				scale: .95
			},
			whileInView: {
				opacity: 1,
				scale: 1
			},
			transition: { duration: .6 },
			viewport: { once: true },
			className: "max-w-6xl mx-auto bg-white shadow-lg rounded-3xl p-8 md:p-12 border border-gray-100",
			children: [
				/* @__PURE__ */ jsxs(motion.div, {
					initial: {
						opacity: 0,
						x: -40
					},
					whileInView: {
						opacity: 1,
						x: 0
					},
					transition: { duration: .5 },
					viewport: { once: true },
					className: "mb-10",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "text-3xl font-bold text-[#111827] mb-5",
						children: "Who We Are"
					}), /* @__PURE__ */ jsxs("p", {
						className: "text-gray-600 leading-relaxed",
						children: [
							"Capital Cleaning & Maintenance is a trusted residential and commercial service company serving ",
							city.name,
							". We deliver complete cleaning, appliance repair, and property maintenance solutions under one roof.",
							/* @__PURE__ */ jsx("br", {}),
							/* @__PURE__ */ jsx("br", {}),
							"Our cleaning division covers home deep cleaning, office cleaning, sofa cleaning, carpet cleaning, mattress cleaning, water tank cleaning, and solar panel cleaning using modern equipment and eco-friendly solutions.",
							/* @__PURE__ */ jsx("br", {}),
							/* @__PURE__ */ jsx("br", {}),
							"Our maintenance and repair division provides expert",
							" ",
							/* @__PURE__ */ jsx("strong", { children: "Geyser & Heater Repair" }),
							",",
							" ",
							/* @__PURE__ */ jsx("strong", { children: "Inverter AC & Refrigerator Repair" }),
							",",
							" ",
							/* @__PURE__ */ jsx("strong", { children: "Roof & Tank Waterproofing / Heat Proofing" }),
							", as well as painting, plumbing, and electrical services.",
							/* @__PURE__ */ jsx("br", {}),
							/* @__PURE__ */ jsx("br", {}),
							"We proudly serve customers across major locations in",
							" ",
							/* @__PURE__ */ jsx("strong", { children: city.name }),
							", including ",
							areasText,
							", and surrounding areas."
						]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mb-10",
					children: [/* @__PURE__ */ jsxs("h2", {
						className: "text-3xl font-bold text-[#111827] mb-5",
						children: ["Our Services in ", city.name]
					}), /* @__PURE__ */ jsx("div", {
						className: "grid sm:grid-cols-2 md:grid-cols-3 gap-4",
						children: services.map((service) => /* @__PURE__ */ jsxs(Link, {
							to: `${basePath}/service/${service.slug}`,
							className: "group bg-[#F3F6FF] p-4 rounded-xl text-gray-700 shadow-sm border border-transparent hover:border-blue-200 hover:bg-blue-50 hover:shadow-md transition-all duration-300 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-green-600 font-bold",
									children: "✔"
								}), /* @__PURE__ */ jsx("span", {
									className: "group-hover:text-[#1D4ED8] group-hover:font-semibold transition",
									children: service.title
								})]
							}), /* @__PURE__ */ jsx("span", {
								className: "text-[#1D4ED8] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300",
								children: "→"
							})]
						}, service.slug))
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid md:grid-cols-2 gap-6 mb-10",
					children: [/* @__PURE__ */ jsxs(motion.div, {
						whileHover: { scale: 1.02 },
						className: "bg-[#F3F6FF] p-6 rounded-2xl shadow-sm border border-transparent hover:border-blue-200 transition-colors",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "text-xl font-bold text-[#1D4ED8] mb-3",
							children: "Our Mission"
						}), /* @__PURE__ */ jsxs("p", {
							className: "text-gray-600",
							children: [
								"To provide reliable, high-quality, and affordable cleaning, repair, and waterproofing solutions across ",
								city.name,
								" while ensuring complete customer satisfaction and convenience."
							]
						})]
					}), /* @__PURE__ */ jsxs(motion.div, {
						whileHover: { scale: 1.02 },
						className: "bg-[#F3F6FF] p-6 rounded-2xl shadow-sm border border-transparent hover:border-blue-200 transition-colors",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "text-xl font-bold text-[#1D4ED8] mb-3",
							children: "Our Vision"
						}), /* @__PURE__ */ jsxs("p", {
							className: "text-gray-600",
							children: [
								"To be the most trusted and preferred home & commercial service provider in ",
								city.name,
								" by delivering top-tier workmanship with professional standards."
							]
						})]
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white p-8 rounded-2xl shadow-lg",
					children: [/* @__PURE__ */ jsx("h3", {
						className: "text-2xl font-bold mb-5",
						children: "Why Choose Capital Cleaning & Maintenance?"
					}), /* @__PURE__ */ jsxs("div", {
						className: "grid md:grid-cols-2 gap-4 text-sm md:text-base",
						children: [
							/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "bg-white/20 rounded-full p-1 text-xs",
									children: "✔"
								}), "Trained & Vetted Service Professionals"]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "bg-white/20 rounded-full p-1 text-xs",
									children: "✔"
								}), "Advanced Cleaning & Diagnostic Equipment"]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "bg-white/20 rounded-full p-1 text-xs",
									children: "✔"
								}), "Residential & Commercial Deep Cleaning"]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "bg-white/20 rounded-full p-1 text-xs",
									children: "✔"
								}), "Geyser, AC Repair & Waterproofing Specialists"]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "bg-white/20 rounded-full p-1 text-xs",
										children: "✔"
									}),
									"Full ",
									city.name,
									" Coverage"
								]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "bg-white/20 rounded-full p-1 text-xs",
									children: "✔"
								}), "Transparent & Affordable Pricing"]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "bg-white/20 rounded-full p-1 text-xs",
									children: "✔"
								}), "Same-Day Dispatch & Quick Response"]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "bg-white/20 rounded-full p-1 text-xs",
									children: "✔"
								}), "Instant WhatsApp Booking Support"]
							})
						]
					})]
				}),
				/* @__PURE__ */ jsx(motion.div, {
					whileHover: { scale: 1.03 },
					whileTap: { scale: .97 },
					className: "text-center mt-12",
					children: /* @__PURE__ */ jsx("a", {
						href: whatsappLink,
						onClick: trackWhatsAppConversion,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-block bg-[#1D4ED8] text-white px-10 py-4 rounded-xl shadow-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300 font-semibold text-lg",
						children: "Book Your Service Today 🚀"
					})
				})
			]
		})]
	})] });
};
//#endregion
//#region src/components/ServiceFAQ.jsx
function ServiceFAQ({ faqs = [], service, city }) {
	const [openIndex, setOpenIndex] = useState(0);
	if (!Array.isArray(faqs) || faqs.length === 0) return null;
	const cityLabel = !city || city.slug === "" ? "Pakistan" : city.name;
	const toggleItem = (index) => {
		setOpenIndex((prev) => prev === index ? -1 : index);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "mt-16 md:mt-20",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "text-center md:text-left mb-8 md:mb-10",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider mb-3",
					children: "FAQs & Service Guide"
				}),
				/* @__PURE__ */ jsxs("h2", {
					className: "text-2xl md:text-3xl font-bold text-gray-900",
					children: [
						"Frequently Asked Questions About",
						" ",
						/* @__PURE__ */ jsx("span", {
							className: "text-blue-600",
							children: service?.title || "Our Services"
						}),
						" ",
						"in ",
						cityLabel
					]
				}),
				/* @__PURE__ */ jsx("div", { className: "w-20 h-1 bg-blue-600 mt-4 mx-auto md:mx-0 rounded-full" })
			]
		}), /* @__PURE__ */ jsx("div", {
			className: "space-y-3.5",
			children: faqs.map((item, index) => {
				const isOpen = openIndex === index;
				return /* @__PURE__ */ jsxs("div", {
					className: `bg-white rounded-2xl border transition-all ${isOpen ? "border-blue-600 shadow-md" : "border-gray-100 shadow-sm hover:border-blue-300"}`,
					children: [/* @__PURE__ */ jsx("h3", { children: /* @__PURE__ */ jsxs("button", {
						type: "button",
						onClick: () => toggleItem(index),
						"aria-expanded": isOpen,
						className: "w-full flex items-center justify-between gap-4 px-5 md:px-6 py-4 md:py-5 text-left font-bold text-gray-900 text-base md:text-lg focus:outline-none",
						children: [/* @__PURE__ */ jsx("span", { children: item.question }), /* @__PURE__ */ jsx(FaChevronDown, { className: `w-4 h-4 shrink-0 text-blue-600 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}` })]
					}) }), /* @__PURE__ */ jsx("div", {
						className: `grid transition-all duration-200 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`,
						children: /* @__PURE__ */ jsx("div", {
							className: "overflow-hidden",
							children: /* @__PURE__ */ jsx("p", {
								className: "px-5 md:px-6 pb-5 pt-2 text-sm md:text-base text-gray-600 leading-relaxed border-t border-gray-100",
								children: item.answer
							})
						})
					})]
				}, index);
			})
		})]
	});
}
//#endregion
//#region src/pages/ServiceDetail.jsx
function ServiceDetail() {
	const { slug } = useParams();
	const location = useLocation();
	const { city, basePath } = useCityContext();
	const service = services.find((item) => item.slug === slug);
	if (!service) return /* @__PURE__ */ jsxs("div", {
		className: "min-h-[70vh] flex flex-col items-center justify-center bg-gray-50",
		children: [
			/* @__PURE__ */ jsx("h1", {
				className: "text-4xl font-bold text-gray-800 mb-4",
				children: "Service Not Found"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-gray-600 mb-6",
				children: "The service you are looking for does not exist."
			}),
			/* @__PURE__ */ jsx(Link, {
				to: `${basePath}/services`,
				className: "text-blue-600 font-semibold hover:underline",
				children: "← Back to Services"
			})
		]
	});
	const serviceFaqs = getServiceFaqs(service, city);
	const processLabel = [
		"home-deep-cleaning",
		"office-cleaning",
		"sofa-cleaning",
		"carpet-cleaning",
		"mattress-cleaning",
		"water-tank-cleaning",
		"solar-panel-cleaning"
	].includes(slug) ? "Cleaning" : "Service";
	const relatedServices = services.filter((item) => item.slug !== slug).slice(0, 6);
	const whatsappLink = `https://wa.me/${city.whatsapp}?text=${encodeURIComponent(`Assalam-o-Alaikum Capital Cleaning & Maintenance, I want to book ${service.title} in ${city.name}.`)}`;
	const areasText = Array.isArray(city.areas) ? city.areas.join(", ") : city.areas;
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(SEO, {
		title: `${service.title} in ${city.name} | Capital Cleaning & Maintenance`,
		description: `Best ${service.title} services in ${city.name} (${areasText}). Fast response, verified staff & affordable pricing.`,
		keywords: `${service.title} ${city.name}, professional ${service.title.toLowerCase()} ${city.name}, ${service.title.toLowerCase()} near me`,
		url: `https://www.capitalcleaning.site${location.pathname}`,
		image: `https://www.capitalcleaning.site${service.hero}`,
		faqs: serviceFaqs
	}), /* @__PURE__ */ jsx("section", {
		className: "bg-[#F9FBFF] min-h-screen py-10 md:py-16",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-7xl mx-auto px-4 md:px-6",
			children: [
				/* @__PURE__ */ jsx(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: { duration: .6 },
					className: "overflow-hidden rounded-2xl md:rounded-3xl shadow-lg md:shadow-xl",
					children: /* @__PURE__ */ jsx("img", {
						src: service.hero,
						alt: `${service.title} in ${city.name}`,
						className: "w-full h-[300px] md:h-[450px] object-cover"
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 md:mt-10",
					children: [
						/* @__PURE__ */ jsxs("span", {
							className: "inline-block bg-blue-100 text-blue-700 text-[10px] md:text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider",
							children: ["📍 Service Location: ", city.name]
						}),
						/* @__PURE__ */ jsxs("h1", {
							className: "text-3xl md:text-5xl font-extrabold text-gray-900 mt-4 leading-tight",
							children: [
								service.title,
								" Services in",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "text-blue-600",
									children: city.name
								})
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 md:mt-6 text-base md:text-lg text-gray-600 leading-relaxed md:leading-8 max-w-4xl",
							children: service.desc
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-8 md:mt-10 bg-white rounded-2xl shadow-sm p-6 border-l-4 border-blue-600",
					children: [
						/* @__PURE__ */ jsxs("h2", {
							className: "text-xl md:text-2xl font-bold mb-3 flex items-center gap-2 text-gray-900",
							children: [
								/* @__PURE__ */ jsx(FaMapMarkerAlt, { className: "text-blue-600" }),
								"Service Areas in ",
								city.name
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "text-sm md:text-base text-gray-600 leading-relaxed md:leading-7",
							children: [
								"Capital Cleaning & Maintenance provides fast doorstep",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "font-semibold",
									children: service.title
								}),
								" across",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "font-bold text-gray-800",
									children: city.name
								}),
								", covering all major sectors and societies:"
							]
						}),
						Array.isArray(city.areas) && /* @__PURE__ */ jsx("div", {
							className: "flex flex-wrap gap-2 mt-4",
							children: city.areas.map((area, idx) => /* @__PURE__ */ jsx("span", {
								className: "bg-blue-50 text-blue-800 border border-blue-100 text-xs font-semibold px-3 py-1 rounded-full",
								children: area
							}, idx))
						})
					]
				}),
				service.before && service.after && /* @__PURE__ */ jsxs("div", {
					className: "grid md:grid-cols-2 gap-8 md:gap-10 mt-12 md:mt-16",
					children: [/* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							x: -20
						},
						whileInView: {
							opacity: 1,
							x: 0
						},
						viewport: { once: true },
						transition: { duration: .5 },
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "text-xl md:text-2xl font-bold mb-4 flex items-center gap-2",
							children: [/* @__PURE__ */ jsx("span", {
								className: "bg-red-100 text-red-600 px-3 py-1 rounded text-sm uppercase tracking-wide",
								children: "Before"
							}), processLabel]
						}), /* @__PURE__ */ jsx("div", {
							className: "rounded-2xl overflow-hidden shadow-lg border border-gray-100",
							children: /* @__PURE__ */ jsx("img", {
								src: service.before,
								alt: `${service.title} before ${processLabel.toLowerCase()} in ${city.name}`,
								className: "w-full h-64 md:h-80 object-cover hover:scale-105 transition duration-500"
							})
						})]
					}), /* @__PURE__ */ jsxs(motion.div, {
						initial: {
							opacity: 0,
							x: 20
						},
						whileInView: {
							opacity: 1,
							x: 0
						},
						viewport: { once: true },
						transition: { duration: .5 },
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "text-xl md:text-2xl font-bold mb-4 flex items-center gap-2",
							children: [/* @__PURE__ */ jsx("span", {
								className: "bg-green-100 text-green-600 px-3 py-1 rounded text-sm uppercase tracking-wide",
								children: "After"
							}), processLabel]
						}), /* @__PURE__ */ jsx("div", {
							className: "rounded-2xl overflow-hidden shadow-lg border border-gray-100",
							children: /* @__PURE__ */ jsx("img", {
								src: service.after,
								alt: `${service.title} after ${processLabel.toLowerCase()} in ${city.name}`,
								className: "w-full h-64 md:h-80 object-cover hover:scale-105 transition duration-500"
							})
						})]
					})]
				}),
				service.features && service.features.length > 0 && /* @__PURE__ */ jsxs("div", {
					className: "mt-16 md:mt-20",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-8 md:mb-10 text-center md:text-left",
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "text-2xl md:text-3xl font-bold text-gray-900",
							children: [
								"What's Included in Our ",
								city.name,
								" Service"
							]
						}), /* @__PURE__ */ jsx("div", { className: "w-20 h-1 bg-blue-600 mt-4 mx-auto md:mx-0 rounded-full" })]
					}), /* @__PURE__ */ jsx("div", {
						className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5",
						children: service.features.map((feature, index) => /* @__PURE__ */ jsxs(motion.div, {
							initial: {
								opacity: 0,
								y: 20
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: { once: true },
							transition: { delay: index * .1 },
							className: "bg-white rounded-xl md:rounded-2xl shadow-sm hover:shadow-md p-4 md:p-5 flex items-start gap-3 transition border border-gray-50",
							children: [/* @__PURE__ */ jsx(FaCheckCircle, { className: "text-green-500 text-xl flex-shrink-0 mt-0.5" }), /* @__PURE__ */ jsx("span", {
								className: "text-gray-700 font-medium text-sm md:text-base",
								children: feature
							})]
						}, index))
					})]
				}),
				/* @__PURE__ */ jsx(ServiceFAQ, {
					faqs: serviceFaqs,
					service,
					city
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-16 md:mt-24 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl md:rounded-3xl p-8 md:p-12 text-center text-white shadow-xl",
					children: [
						/* @__PURE__ */ jsxs("h2", {
							className: "text-2xl md:text-4xl font-bold leading-tight",
							children: [
								"Need Professional ",
								service.title,
								" ",
								/* @__PURE__ */ jsx("br", { className: "hidden md:block" }),
								" in ",
								city.name,
								"?"
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-4 text-blue-100 text-sm md:text-base max-w-2xl mx-auto leading-relaxed",
							children: [
								"Get in touch with our ",
								city.name,
								" team for instant booking, free estimates, and professional doorstep services today."
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 md:mt-10",
							children: [/* @__PURE__ */ jsxs("a", {
								href: whatsappLink,
								target: "_blank",
								rel: "noopener noreferrer",
								onClick: trackWhatsAppConversion,
								className: "inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-6 md:px-8 py-3.5 rounded-xl font-bold hover:bg-gray-50 hover:shadow-lg transition-all w-full sm:w-auto",
								children: [
									/* @__PURE__ */ jsx(FaWhatsapp, { className: "text-2xl text-green-500" }),
									"WhatsApp ",
									city.shortName
								]
							}), /* @__PURE__ */ jsxs("a", {
								href: `tel:${city.phone.replace(/[^0-9+]/g, "")}`,
								onClick: trackCallConversion,
								className: "inline-flex items-center justify-center gap-2 bg-blue-900/50 text-white px-6 md:px-8 py-3.5 rounded-xl font-bold hover:bg-blue-900 border border-blue-500/30 transition-all w-full sm:w-auto",
								children: [
									/* @__PURE__ */ jsx(FaPhoneAlt, { className: "text-lg text-blue-300" }),
									"Call: ",
									city.phone
								]
							})]
						})
					]
				}),
				relatedServices.length > 0 && /* @__PURE__ */ jsxs("div", {
					className: "mt-20 md:mt-28",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "text-center mb-10 md:mb-14",
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "text-3xl md:text-4xl font-extrabold text-gray-900",
							children: ["Other Services in ", city.name]
						}), /* @__PURE__ */ jsxs("p", {
							className: "mt-3 text-gray-600 max-w-2xl mx-auto",
							children: [
								"Explore our other professional cleaning and maintenance solutions available across ",
								city.name,
								"."
							]
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8",
						children: relatedServices.map((relatedService) => /* @__PURE__ */ jsxs(Link, {
							to: `${basePath}/service/${relatedService.slug}`,
							className: "group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "overflow-hidden relative h-48 md:h-52",
								children: [/* @__PURE__ */ jsx("img", {
									src: relatedService.hero,
									alt: `${relatedService.title} in ${city.name}`,
									className: "w-full h-full object-cover group-hover:scale-105 transition duration-700"
								}), /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" })]
							}), /* @__PURE__ */ jsxs("div", {
								className: "p-6 flex flex-col flex-grow",
								children: [
									/* @__PURE__ */ jsx("h3", {
										className: "text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors",
										children: relatedService.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-3 text-gray-600 text-sm leading-relaxed line-clamp-3 flex-grow",
										children: relatedService.desc
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-5 flex items-center gap-2 text-blue-600 font-semibold text-sm",
										children: ["View Service Details", /* @__PURE__ */ jsx(FaArrowRight, { className: "group-hover:translate-x-1.5 transition-transform" })]
									})
								]
							})]
						}, relatedService.slug))
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-16 pt-8 border-t border-gray-200 flex flex-wrap items-center justify-center gap-3 text-sm text-gray-600",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-semibold text-gray-800",
						children: "Also available in:"
					}), CITY_LIST.map((targetCity) => /* @__PURE__ */ jsxs(Link, {
						to: `/${targetCity.slug}/service/${service.slug}`,
						className: `px-3 py-1 rounded-full border transition ${city.slug === targetCity.slug ? "bg-blue-600 text-white border-blue-600 font-semibold" : "bg-white text-gray-700 border-gray-200 hover:border-blue-400 hover:text-blue-600"}`,
						children: [
							service.title,
							" in ",
							targetCity.name
						]
					}, targetCity.slug))]
				})
			]
		})
	})] });
}
//#endregion
//#region src/App.jsx
function CityGuard({ children }) {
	const { citySlug } = useParams();
	const normalizedSlug = citySlug?.toLowerCase();
	if (!(normalizedSlug && normalizedSlug !== "default" && Object.prototype.hasOwnProperty.call(CITIES, normalizedSlug))) return /* @__PURE__ */ jsx(NotFound, {});
	return children;
}
function App() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(ScrollToTop, {}),
		/* @__PURE__ */ jsx(Navbar, {}),
		/* @__PURE__ */ jsx("div", {
			className: "pt-16 md:pt-20 min-h-screen",
			children: /* @__PURE__ */ jsxs(Routes, { children: [
				/* @__PURE__ */ jsx(Route, {
					path: "/",
					element: /* @__PURE__ */ jsx(Home, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/service/:slug",
					element: /* @__PURE__ */ jsx(ServiceDetail, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/services",
					element: /* @__PURE__ */ jsx(ServicesPage, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/contact",
					element: /* @__PURE__ */ jsx(ContactUs, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/about",
					element: /* @__PURE__ */ jsx(AboutUs, {})
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/:citySlug",
					element: /* @__PURE__ */ jsx(CityGuard, { children: /* @__PURE__ */ jsx(Home, {}) })
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/:citySlug/service/:slug",
					element: /* @__PURE__ */ jsx(CityGuard, { children: /* @__PURE__ */ jsx(ServiceDetail, {}) })
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/:citySlug/services",
					element: /* @__PURE__ */ jsx(CityGuard, { children: /* @__PURE__ */ jsx(ServicesPage, {}) })
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/:citySlug/contact",
					element: /* @__PURE__ */ jsx(CityGuard, { children: /* @__PURE__ */ jsx(ContactUs, {}) })
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "/:citySlug/about",
					element: /* @__PURE__ */ jsx(CityGuard, { children: /* @__PURE__ */ jsx(AboutUs, {}) })
				}),
				/* @__PURE__ */ jsx(Route, {
					path: "*",
					element: /* @__PURE__ */ jsx(NotFound, {})
				})
			] })
		}),
		/* @__PURE__ */ jsx(FloatingActions, {}),
		/* @__PURE__ */ jsx(Footer, {})
	] });
}
//#endregion
//#region src/entry-server.jsx
var HelmetProvider = HelmetAsync.HelmetProvider || HelmetAsync.default?.HelmetProvider;
function getRoutes() {
	const routes = [
		"/",
		"/services",
		"/contact",
		"/about"
	];
	for (const service of services) routes.push(`/service/${service.slug}`);
	const citySlugs = Object.keys(CITIES).filter((slug) => slug.toLowerCase() !== "default");
	for (const city of citySlugs) {
		routes.push(`/${city}`);
		routes.push(`/${city}/services`);
		routes.push(`/${city}/contact`);
		routes.push(`/${city}/about`);
		for (const service of services) routes.push(`/${city}/service/${service.slug}`);
	}
	return routes;
}
function render(url) {
	const helmetContext = {};
	const html = renderToString(/* @__PURE__ */ jsx(HelmetProvider, {
		context: helmetContext,
		children: /* @__PURE__ */ jsx(StaticRouter, {
			location: url,
			children: /* @__PURE__ */ jsx(App, {})
		})
	}));
	const { helmet } = helmetContext;
	return {
		html,
		head: helmet ? [
			helmet.title.toString(),
			helmet.meta.toString(),
			helmet.link.toString(),
			helmet.script.toString()
		].join("\n    ") : ""
	};
}
//#endregion
export { getRoutes, render };
