
import type {
  TowerId,
} from "@/components/three/Tower";

export type Apartment = {
  id: string;
  tower: TowerId;
  floor: number;
  unit: number;
  type: "2 BHK" | "3 BHK" | "4 BHK";
  area: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  availability: "Available" | "Reserved" | "Sold";
  facing: string;
};

const apartmentTemplates = [
  {
    unit: 1,
    type: "2 BHK",
    area: 1250,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    facing: "North East",
  },
  {
    unit: 2,
    type: "3 BHK",
    area: 1680,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    facing: "North West",
  },
  {
    unit: 3,
    type: "3 BHK",
    area: 1820,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    facing: "South East",
  },
  {
    unit: 4,
    type: "4 BHK",
    area: 2450,
    bedrooms: 4,
    bathrooms: 4,
    balconies: 3,
    facing: "South West",
  },
] as const;

export function getApartments(
  tower: TowerId,
  floor: number
): Apartment[] {
  return apartmentTemplates.map((template) => {
    const availability =
      (floor + template.unit) % 11 === 0
        ? "Sold"
        : (floor + template.unit) % 5 === 0
          ? "Reserved"
          : "Available";

    return {
      ...template,
      id: `${tower}-${floor}${String(
        template.unit
      ).padStart(2, "0")}`,
      tower,
      floor,
      availability,
    };
  });
}

export const allApartments: Apartment[] = (
  ["A", "B"] as const
).flatMap((tower) =>
  Array.from(
    { length: 20 },
    (_, index) => getApartments(tower, index + 1)
  ).flat()
);
