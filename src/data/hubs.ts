/** AKA hub slugs mapped to legacy service slugs */
export const hubs = [
  {
    hubId: 1,
    slug: "junk-removal-miami-dade",
    title: "Junk Removal Miami-Dade",
    primaryKeyword: "junk removal miami",
    volume: 1300,
  },
  {
    hubId: 2,
    slug: "furniture-removal",
    title: "Furniture Removal",
    primaryKeyword: "furniture removal miami",
    volume: 90,
  },
  {
    hubId: 3,
    slug: "appliance-removal",
    title: "Appliance Removal",
    primaryKeyword: "appliance removal miami",
    volume: 10,
  },
  {
    hubId: 4,
    slug: "construction-debris-removal",
    title: "Construction Debris Removal",
    primaryKeyword: "construction debris removal miami",
    volume: 10,
  },
  {
    hubId: 5,
    slug: "yard-waste-removal",
    title: "Yard Waste Removal",
    primaryKeyword: "yard waste removal miami",
    volume: 10,
  },
  {
    hubId: 6,
    slug: "estate-cleanouts",
    title: "Estate Cleanouts",
    primaryKeyword: "estate cleanout miami",
    volume: 10,
  },
] as const;

export const serviceToHub: Record<string, string> = {
  "furniture-removal": "furniture-removal",
  "appliance-removal": "appliance-removal",
  "construction-debris": "construction-debris-removal",
  "yard-waste-removal": "yard-waste-removal",
  "trailer-rental": "junk-removal-miami-dade",
  "estate-cleanouts": "estate-cleanouts",
};

export function getHub(slug: string) {
  return hubs.find((h) => h.slug === slug);
}
