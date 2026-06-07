export type LocationKeyword = {
  keyword: string;
  volume: number;
  competition?: string;
};

export type ServiceLocation = {
  slug: string;
  city: string;
  county: string;
  primaryKeyword: string;
  primaryVolume: number;
  competition: string;
  zipCodes: string[];
  neighborhoods: string[];
  keywords: LocationKeyword[];
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroHighlight: string;
  intro: string;
};

export const locations: ServiceLocation[] = [
  {
    slug: "hialeah",
    city: "Hialeah",
    county: "Miami-Dade",
    primaryKeyword: "junk removal hialeah",
    primaryVolume: 210,
    competition: "MEDIUM",
    zipCodes: ["33010", "33012", "33013", "33014", "33016", "33018"],
    neighborhoods: [
      "Palm Springs North",
      "West Hialeah",
      "Hialeah Gardens border",
      "East Hialeah",
      "Gratigny",
      "Amelia District",
    ],
    keywords: [
      { keyword: "junk removal hialeah", volume: 210, competition: "MEDIUM" },
      { keyword: "debris removal hialeah", volume: 10, competition: "LOW" },
      { keyword: "junk hauling hialeah", volume: 10, competition: "LOW" },
      { keyword: "furniture removal hialeah", volume: 10, competition: "MEDIUM" },
      { keyword: "appliance removal hialeah", volume: 10, competition: "LOW" },
      { keyword: "estate cleanout hialeah", volume: 10, competition: "LOW" },
    ],
    metaTitle: "Junk Removal Hialeah FL | Dump It With Mario",
    metaDescription:
      "Junk removal in Hialeah, FL from Dump It With Mario. Debris hauling, furniture pickup, trailer rental, and estate cleanouts. Call (786) 521-2324 for a free quote.",
    heroTitle: "Junk Removal",
    heroHighlight: "Hialeah, FL.",
    intro:
      "Based on W 60th St in Hialeah, Mario's crew handles residential junk pickups, garage cleanouts, construction debris, and trailer rentals across every major Hialeah zip code.",
  },
  {
    slug: "miami",
    city: "Miami",
    county: "Miami-Dade",
    primaryKeyword: "junk removal miami",
    primaryVolume: 1300,
    competition: "MEDIUM",
    zipCodes: [
      "33125",
      "33126",
      "33127",
      "33142",
      "33144",
      "33147",
      "33150",
      "33166",
      "33172",
      "33178",
      "33135",
      "33136",
      "33138",
    ],
    neighborhoods: [
      "Allapattah",
      "Liberty City",
      "Little Havana",
      "Wynwood",
      "Upper East Side",
      "Medley",
      "Doral border",
      "Airport District",
    ],
    keywords: [
      { keyword: "junk removal miami", volume: 1300, competition: "MEDIUM" },
      { keyword: "miami junk removal", volume: 1300, competition: "MEDIUM" },
      { keyword: "junk removal miami fl", volume: 1300, competition: "MEDIUM" },
      { keyword: "furniture removal miami", volume: 90, competition: "HIGH" },
      { keyword: "free junk removal miami", volume: 70, competition: "MEDIUM" },
      { keyword: "debris removal miami", volume: 20, competition: "LOW" },
      { keyword: "junk removal miami gardens", volume: 50, competition: "LOW" },
      { keyword: "construction debris removal miami", volume: 10, competition: "MEDIUM" },
    ],
    metaTitle: "Junk Removal Miami FL | Same-Day Hauling | Dump It With Mario",
    metaDescription:
      "Need junk removal in Miami, FL? Dump It With Mario hauls furniture, appliances, yard waste, and construction debris with upfront pricing. Call (786) 521-2324.",
    heroTitle: "Junk Removal",
    heroHighlight: "Miami, FL.",
    intro:
      "From Allapattah to Medley, we haul junk across central and west Miami with the same upfront pricing and local crew customers expect from a Hialeah-based operator.",
  },
  {
    slug: "miami-gardens",
    city: "Miami Gardens",
    county: "Miami-Dade",
    primaryKeyword: "junk removal miami gardens",
    primaryVolume: 50,
    competition: "LOW",
    zipCodes: ["33014", "33054", "33055", "33056", "33169", "33179"],
    neighborhoods: [
      "Carol City",
      "Norland",
      "Bunche Park",
      "Lake Lucerne",
      "Scott Lake",
      "Sunrise Heights",
    ],
    keywords: [
      { keyword: "junk removal miami gardens", volume: 50, competition: "LOW" },
      { keyword: "junk hauling miami gardens", volume: 10, competition: "LOW" },
      { keyword: "debris removal miami gardens", volume: 10, competition: "LOW" },
      { keyword: "furniture removal miami gardens", volume: 10, competition: "LOW" },
      { keyword: "yard waste removal miami gardens", volume: 10, competition: "LOW" },
      { keyword: "estate cleanout miami gardens", volume: 10, competition: "LOW" },
    ],
    metaTitle: "Junk Removal Miami Gardens FL | Dump It With Mario",
    metaDescription:
      "Low-competition local junk removal in Miami Gardens, FL. Garage cleanouts, debris hauling, and trailer rental from a nearby Hialeah crew. Free quotes: (786) 521-2324.",
    heroTitle: "Junk Removal",
    heroHighlight: "Miami Gardens.",
    intro:
      "Miami Gardens searches lean local — and so do we. Dump It With Mario dispatches from Hialeah for fast junk and debris pickups across Carol City, Norland, and surrounding zip codes.",
  },
  {
    slug: "doral",
    city: "Doral",
    county: "Miami-Dade",
    primaryKeyword: "junk removal doral",
    primaryVolume: 20,
    competition: "HIGH",
    zipCodes: ["33122", "33126", "33166", "33172", "33178"],
    neighborhoods: [
      "Doral Isles",
      "Medley",
      "Blue Lagoon",
      "Doral Central",
      "Venezuela Avenue corridor",
      "NW 36th Street industrial",
    ],
    keywords: [
      { keyword: "junk removal doral", volume: 20, competition: "HIGH" },
      { keyword: "debris removal doral", volume: 10, competition: "MEDIUM" },
      { keyword: "junk hauling doral", volume: 10, competition: "MEDIUM" },
      { keyword: "construction debris removal doral", volume: 10, competition: "MEDIUM" },
      { keyword: "furniture removal doral", volume: 10, competition: "LOW" },
      { keyword: "commercial junk removal doral", volume: 10, competition: "HIGH" },
    ],
    metaTitle: "Junk Removal Doral FL | Debris & Trailer Rental",
    metaDescription:
      "Junk removal and debris hauling in Doral, FL for homes, warehouses, and renovation sites. Upfront quotes from Dump It With Mario — call (786) 521-2324.",
    heroTitle: "Junk Removal",
    heroHighlight: "Doral, FL.",
    intro:
      "Doral jobs often mean tight timelines and mixed loads — office cleanouts, renovation debris, and warehouse junk. We quote upfront before the crew loads a single item.",
  },
  {
    slug: "miami-lakes",
    city: "Miami Lakes",
    county: "Miami-Dade",
    primaryKeyword: "junk removal miami lakes",
    primaryVolume: 10,
    competition: "LOW",
    zipCodes: ["33014", "33016"],
    neighborhoods: [
      "Royal Oaks",
      "Lake Martha",
      "Miami Lakes Main Street",
      "Shoma Village",
      "Optimist Club area",
      "Palm Springs North border",
    ],
    keywords: [
      { keyword: "junk removal miami lakes", volume: 10, competition: "LOW" },
      { keyword: "miami lakes junk removal", volume: 10, competition: "LOW" },
      { keyword: "debris removal miami lakes", volume: 10, competition: "LOW" },
      { keyword: "furniture removal miami lakes", volume: 10, competition: "LOW" },
      { keyword: "garage cleanout miami lakes", volume: 10, competition: "LOW" },
      { keyword: "yard waste removal miami lakes", volume: 10, competition: "LOW" },
    ],
    metaTitle: "Junk Removal Miami Lakes FL | Local Crew | Dump It With Mario",
    metaDescription:
      "Junk removal in Miami Lakes, FL — garage cleanouts, furniture hauling, and yard debris from a nearby Hialeah-based crew. Request a quote: (786) 521-2324.",
    heroTitle: "Junk Removal",
    heroHighlight: "Miami Lakes.",
    intro:
      "Miami Lakes homeowners call when the garage is full, the renovation wrap-up needs hauling, or storm debris piles up. We're minutes away from Hialeah with same-day options when routes allow.",
  },
  {
    slug: "opa-locka",
    city: "Opa-locka",
    county: "Miami-Dade",
    primaryKeyword: "junk removal opa-locka",
    primaryVolume: 10,
    competition: "LOW",
    zipCodes: ["33054", "33055", "33056"],
    neighborhoods: [
      "Magnolia North",
      "Bunche Park",
      "Sherbondy Village",
      "Opa-locka Executive Airport area",
      "NW 135th Street corridor",
      "Miami Gardens border",
    ],
    keywords: [
      { keyword: "junk removal opa-locka", volume: 10, competition: "LOW" },
      { keyword: "opa-locka junk removal", volume: 10, competition: "LOW" },
      { keyword: "debris removal opa-locka", volume: 10, competition: "LOW" },
      { keyword: "junk hauling opa-locka", volume: 10, competition: "LOW" },
      { keyword: "estate cleanout opa-locka", volume: 10, competition: "LOW" },
      { keyword: "yard waste removal opa-locka", volume: 10, competition: "LOW" },
    ],
    metaTitle: "Junk Removal Opa-locka FL | Dump It With Mario",
    metaDescription:
      "Affordable junk removal in Opa-locka, FL. Furniture, appliances, yard waste, and property cleanouts hauled by Dump It With Mario. Call (786) 521-2324.",
    heroTitle: "Junk Removal",
    heroHighlight: "Opa-locka.",
    intro:
      "Opa-locka pickups are a natural fit for our Hialeah dispatch route. We handle bulky items, rental-property turnovers, and storm debris with clear pricing before we load.",
  },
];

export function getLocation(slug: string): ServiceLocation | undefined {
  return locations.find((location) => location.slug === slug);
}
