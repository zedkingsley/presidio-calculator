export interface Listing {
  id: string;
  unitType: string;
  bedrooms: number;
  area: string;
  rent: number;
  description: string;
}

export const listings: Listing[] = [
  // Studios
  {
    id: "studio-1",
    unitType: "Studio",
    bedrooms: 0,
    area: "East Washington",
    rent: 2800,
    description: "Compact studio with park views",
  },
  {
    id: "studio-2",
    unitType: "Studio",
    bedrooms: 0,
    area: "Letterman",
    rent: 3100,
    description: "Updated studio near the Letterman District",
  },
  {
    id: "studio-3",
    unitType: "Studio",
    bedrooms: 0,
    area: "Baker Beach",
    rent: 3450,
    description: "Premium studio with ocean proximity",
  },

  // 1 Bedrooms
  {
    id: "1br-1",
    unitType: "1 Bedroom",
    bedrooms: 1,
    area: "Portola",
    rent: 3540,
    description: "Cozy 1BR in historic Portola neighborhood",
  },
  {
    id: "1br-2",
    unitType: "1 Bedroom",
    bedrooms: 1,
    area: "East Washington",
    rent: 3850,
    description: "Renovated 1BR with in-unit laundry",
  },
  {
    id: "1br-3",
    unitType: "1 Bedroom",
    bedrooms: 1,
    area: "Crissy Field",
    rent: 4200,
    description: "1BR with Golden Gate Bridge views",
  },
  {
    id: "1br-4",
    unitType: "1 Bedroom",
    bedrooms: 1,
    area: "Letterman",
    rent: 4500,
    description: "Premium 1BR in Letterman Digital Arts center",
  },

  // 2 Bedrooms
  {
    id: "2br-1",
    unitType: "2 Bedroom",
    bedrooms: 2,
    area: "East Washington",
    rent: 4500,
    description: "Spacious 2BR with updated kitchen",
  },
  {
    id: "2br-2",
    unitType: "2 Bedroom",
    bedrooms: 2,
    area: "Portola",
    rent: 4761,
    description: "Classic 2BR with hardwood floors",
  },
  {
    id: "2br-3",
    unitType: "2 Bedroom",
    bedrooms: 2,
    area: "Crissy Field",
    rent: 5200,
    description: "2BR with bay views and parking",
  },
  {
    id: "2br-4",
    unitType: "2 Bedroom",
    bedrooms: 2,
    area: "Baker Beach",
    rent: 5500,
    description: "Corner 2BR steps from Baker Beach",
  },

  // 3 Bedrooms
  {
    id: "3br-1",
    unitType: "3 Bedroom",
    bedrooms: 3,
    area: "Portola",
    rent: 5500,
    description: "Family-sized 3BR with yard access",
  },
  {
    id: "3br-2",
    unitType: "3 Bedroom",
    bedrooms: 3,
    area: "East Washington",
    rent: 6500,
    description: "Renovated 3BR townhome style",
  },
  {
    id: "3br-3",
    unitType: "3 Bedroom",
    bedrooms: 3,
    area: "Baker Beach",
    rent: 7800,
    description: "Premium 3BR with ocean views",
  },

  // 4 Bedrooms
  {
    id: "4br-1",
    unitType: "4 Bedroom",
    bedrooms: 4,
    area: "Letterman",
    rent: 7000,
    description: "Spacious 4BR near schools and trails",
  },
  {
    id: "4br-2",
    unitType: "4 Bedroom",
    bedrooms: 4,
    area: "Crissy Field",
    rent: 10000,
    description: "Executive 4BR with panoramic bay views",
  },
  {
    id: "4br-3",
    unitType: "4 Bedroom",
    bedrooms: 4,
    area: "Baker Beach",
    rent: 14000,
    description: "Landmark estate home on officers' row",
  },
];

export const LAST_UPDATED = "April 2026";
