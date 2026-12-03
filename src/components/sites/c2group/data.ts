import companiesJson from "./companies.json";

export type Company = {
  href: string;
  cat: string;
  name: string;
  desc: string;
  logo: string;
};

export const companies = companiesJson as Company[];

export const categories = [
  { id: "", label: "All Companies", count: 30 },
  { id: "Mobility", label: "Mobility", count: 11 },
  { id: "Technology", label: "Technology", count: 10 },
  { id: "Retail & Services", label: "Retail & Services", count: 9 },
] as const;

export const keyFacts = [
  {
    label: "30 Companies",
    text: "30 Companies with various business units.",
  },
  {
    label: "Core IP",
    text: "Core IP in each business.",
  },
  {
    label: "30+ Years",
    text: "Over 30 years experience in Motor and allied industries.",
  },
  {
    label: "Diverse Offering",
    text: "Diverse offering to all customers.",
  },
  {
    label: "Efficiency",
    text: "All services are designed to improve customer efficiency.",
  },
  {
    label: "Independent",
    text: "Each entity is operated and managed independently with unique offerings.",
  },
  {
    label: "Tailor-made",
    text: "Each entity can create tailor-made packages to suit business.",
  },
  {
    label: "Business Growth",
    text: "We are committed to growing your business effectively.",
  },
] as const;

export const aboutSlides = [
  {
    before: "We use our knowledge of ",
    highlight: "technology, software and internet business",
    after: " to support and grow our customers' business.",
  },
  {
    before: "C2 Investments is a ",
    highlight: "holding company",
    after: " proficient in motor and allied industries, and other services.",
  },
  {
    before: "Partnering with you to ",
    highlight: "maximize business opportunities",
    after: " & growth.",
  },
] as const;

export const whatWeDo = [
  {
    title: "Technology platforms.",
    body: "We build, operate and grow software platforms that move real money in real markets. Auctions, marketing, valuation, training, BI.",
  },
  {
    title: "Motor and allied industries.",
    body: "Deep operational knowledge across motor retail, motorcycles, accessories, vehicle branding, signage and B-BBEE supply chain.",
  },
  {
    title: "Long-horizon investment.",
    body: "We partner with founders for the long haul. We bring capital, systems and a network, then let the operators run.",
  },
] as const;

export const BROCHURE_URL =
  "https://c2group.co.za/wp-content/uploads/2026/11/C2-Group-Brochure-2026.pdf";

export const SOURCE = {
  team: "https://c2group.co.za/our-team/",
  cv: "https://c2group.co.za/submit-your-cv/",
  contact: "https://c2group.co.za/contact-us/",
  terms: "https://c2group.co.za/terms-conditions/",
  cookies: "https://c2group.co.za/cookie-policy-za/",
  paia: "https://c2group.co.za/wp-content/uploads/2026/11/C2_PAIA_Manual.pdf",
  linkedin: "https://za.linkedin.com/company/c2-investment-technologies-group",
  chat: "https://aixassistantportal.com/demo/widget/wgt_1774867550608_2uh1hrvkx1j",
} as const;
