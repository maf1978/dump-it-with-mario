export const site = {
  businessName: "Dump It With Mario",
  legalName: "Dump It With Mario",
  tagline: "Hialeah debris removal — you relax, we haul.",
  url: "https://dumpitwithmario.com",
  phone: "(786) 521-2324",
  phoneRaw: "+17865212324",
  email: "hello@dumpitwithmario.com",
  address: {
    street: "2307 W 60th St",
    city: "Hialeah",
    state: "FL",
    zip: "33012",
  },
  geo: {
    lat: 25.8652,
    lng: -80.324,
  },
  hours: {
    monday: "7:00 AM – 7:00 PM",
    tuesday: "7:00 AM – 7:00 PM",
    wednesday: "7:00 AM – 7:00 PM",
    thursday: "7:00 AM – 7:00 PM",
    friday: "7:00 AM – 7:00 PM",
    saturday: "8:00 AM – 5:00 PM",
    sunday: "By appointment",
  },
  licenses: [
    { type: "FL Contractor License", number: "TBD" },
  ],
  reviews: {
    rating: 4.6,
    count: 0,
    source: "Google",
    url: "",
  },
  social: {
    facebook: "",
    instagram: "",
    google: "",
  },
  serviceArea: [
    { city: "Hialeah", slug: "hialeah" },
    { city: "Miami", slug: "miami" },
    { city: "Miami Gardens", slug: "miami-gardens" },
    { city: "Doral", slug: "doral" },
    { city: "Miami Lakes", slug: "miami-lakes" },
    { city: "Opa-locka", slug: "opa-locka" },
  ],
  leadCapture: {
    type: "netlify" as const,
    ghlFormId: "",
    webhookUrl: null,
    thankYouUrl: "/thank-you",
  },
} as const;

export const services = [
  {
    slug: "furniture-removal",
    title: "Furniture Removal",
    shortDescription: "Sofas, beds, tables, dressers, and bulky items hauled away cleanly.",
  },
  {
    slug: "appliance-removal",
    title: "Appliance Removal",
    shortDescription: "Old refrigerators, washers, dryers, stoves, and heavy appliances removed.",
  },
  {
    slug: "construction-debris",
    title: "Construction Debris",
    shortDescription: "Renovation debris, drywall, lumber, tile, and jobsite cleanup support.",
  },
  {
    slug: "yard-waste-removal",
    title: "Yard Waste Removal",
    shortDescription: "Branches, leaves, palms, storm debris, and outdoor clutter cleared fast.",
  },
  {
    slug: "trailer-rental",
    title: "Trailer Rental",
    shortDescription: "Dump trailer rental options for projects that need extra hauling capacity.",
  },
  {
    slug: "estate-cleanouts",
    title: "Estate Cleanouts",
    shortDescription: "Respectful, efficient cleanouts when a property needs to be emptied.",
  },
] as const;

export const processSteps = [
  {
    title: "You call or book online",
    description: "Tell us what needs to go. We confirm load size, access, and timing.",
  },
  {
    title: "Crew arrives on site",
    description: "Mario's team shows up ready to load — no guessing, no runaround.",
  },
  {
    title: "Upfront price before hauling",
    description: "You know the cost before we start. No surprise fees at the curb.",
  },
  {
    title: "We haul and you relax",
    description: "Your space is cleared. Disposal and recycling handled responsibly.",
  },
] as const;
