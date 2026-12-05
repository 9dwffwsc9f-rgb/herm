// Fahrzeugklassen und Modelle von Herm.
// Gebucht und angezeigt werden Klassen. Jede Klasse zeigt ihr erstes Modell aus der Liste von Herm.
// Mindestalter, Führerscheindauer, Leistung und Höchstgeschwindigkeit stammen von Herm.
// Die Tagespreise sind PLATZHALTER und müssen noch festgelegt werden.

import type { StaticImageData } from "next/image";
import bmw120i from "@/images/fahrzeuge/bmw-120i.png";
import bmwM135i from "@/images/fahrzeuge/bmw-m135i.png";
import bmw320i from "@/images/fahrzeuge/bmw-320i.png";
import bmwM350 from "@/images/fahrzeuge/bmw-m350.png";
import bmwM3 from "@/images/fahrzeuge/bmw-m3.png";
import bmwM2 from "@/images/fahrzeuge/bmw-m2.png";
import bmwM5 from "@/images/fahrzeuge/bmw-m5.png";

export type BodyType = "kompakt" | "limousine" | "coupe";

export type ClassGroup = "Compact" | "Sedan" | "Special";

export type RentalClass = {
  code: string;
  name: string;
  group: ClassGroup;
  /** Mindestalter des Hauptfahrers in Jahren */
  minAge: number;
  /** Mindestdauer des Führerscheinbesitzes in Monaten */
  minLicenseMonths: number;
  /** Platzhalterpreis */
  pricePerDay: number;
  /** Auf der Startseite zeigen */
  featured?: boolean;
};

export const classGroups: ClassGroup[] = ["Compact", "Sedan", "Special"];

const CE: RentalClass = {
  code: "CE",
  name: "Compact Elite",
  group: "Compact",
  minAge: 18,
  minLicenseMonths: 0,
  pricePerDay: 79,
  featured: true,
};
const CES: RentalClass = {
  code: "CES",
  name: "Compact Elite Sport",
  group: "Compact",
  minAge: 18,
  minLicenseMonths: 12,
  pricePerDay: 129,
  featured: true,
};
const SE: RentalClass = {
  code: "SE",
  name: "Sedan Elite",
  group: "Sedan",
  minAge: 18,
  minLicenseMonths: 12,
  pricePerDay: 99,
};
const SES: RentalClass = {
  code: "SES",
  name: "Sedan Elite Sport",
  group: "Sedan",
  minAge: 19,
  minLicenseMonths: 18,
  pricePerDay: 169,
};
const SEP: RentalClass = {
  code: "SEP",
  name: "Sedan Elite Performance",
  group: "Sedan",
  minAge: 21,
  minLicenseMonths: 24,
  pricePerDay: 249,
  featured: true,
};
const GA: RentalClass = {
  code: "SEP-GA",
  name: "Special Elite Performance A",
  group: "Special",
  minAge: 19,
  minLicenseMonths: 18,
  pricePerDay: 219,
};
const GB: RentalClass = {
  code: "SEP-GB",
  name: "Special Elite Performance B",
  group: "Special",
  minAge: 21,
  minLicenseMonths: 24,
  pricePerDay: 289,
};
const GC: RentalClass = {
  code: "SEP-GC",
  name: "Special Elite Performance C",
  group: "Special",
  minAge: 24,
  minLicenseMonths: 36,
  pricePerDay: 359,
  featured: true,
};

const rentalClasses: RentalClass[] = [CE, CES, SE, SES, SEP, GA, GB, GC];

export type Vehicle = {
  id: string;
  name: string;
  body: BodyType;
  ps: number;
  /** Höchstgeschwindigkeit in km/h */
  vmax: number;
  rentalClass: RentalClass;
  /** Foto auf weißem Grund. Ohne Foto wird die Zeichnung der Karosserieform gezeigt. */
  image?: StaticImageData;
  /** In der Liste von Herm mit * markiert – Bedeutung noch offen, bisher ohne Wirkung. */
  starred?: boolean;
};

/** Reihenfolge wie in der Liste von Herm: Das erste Modell einer Klasse steht für die Klasse. */
const fleet: Vehicle[] = [
  {
    id: "bmw-120i",
    name: "BMW 1er 120i",
    body: "kompakt",
    ps: 170,
    vmax: 226,
    rentalClass: CE,
    image: bmw120i,
    starred: true,
  },
  {
    id: "audi-a3",
    name: "Audi A3 Sportback TFSI",
    body: "kompakt",
    ps: 160,
    vmax: 230,
    rentalClass: CE,
  },
  {
    id: "bmw-m135i",
    name: "BMW 1er M135i",
    body: "kompakt",
    ps: 300,
    vmax: 250,
    rentalClass: CES,
    image: bmwM135i,
    starred: true,
  },
  {
    id: "audi-s3",
    name: "Audi S3 Sportback",
    body: "kompakt",
    ps: 333,
    vmax: 250,
    rentalClass: CES,
  },
  {
    id: "bmw-320i",
    name: "BMW 3er 320i",
    body: "limousine",
    ps: 211,
    vmax: 235,
    rentalClass: SE,
    image: bmw320i,
  },
  {
    id: "bmw-m350",
    name: "BMW 3er M350 xDrive",
    body: "limousine",
    ps: 433,
    vmax: 250,
    rentalClass: SES,
    image: bmwM350,
  },
  {
    id: "bmw-m3",
    name: "BMW M3 xDrive",
    body: "limousine",
    ps: 530,
    vmax: 275,
    rentalClass: SEP,
    image: bmwM3,
  },
  {
    id: "bmw-m2",
    name: "BMW M2",
    body: "coupe",
    ps: 480,
    vmax: 275,
    rentalClass: GA,
    image: bmwM2,
  },
  {
    id: "audi-rs3",
    name: "Audi RS3",
    body: "kompakt",
    ps: 400,
    vmax: 290,
    rentalClass: GA,
  },
  {
    id: "audi-rs5",
    name: "Audi RS5",
    body: "limousine",
    ps: 639,
    vmax: 285,
    rentalClass: GB,
  },
  {
    id: "bmw-m5",
    name: "BMW M5",
    body: "limousine",
    ps: 727,
    vmax: 305,
    rentalClass: GC,
    image: bmwM5,
  },
];

/** Eine buchbare Klasse mit dem Modell, das für sie gezeigt wird. */
export type Category = RentalClass & {
  vehicle: Vehicle;
  /** z. B. „BMW 1er 120i oder ähnlich“ – der Zusatz nur, wenn die Klasse mehrere Modelle hat. */
  modelLabel: string;
};

export const categories: Category[] = rentalClasses.map((rentalClass) => {
  const models = fleet.filter((item) => item.rentalClass === rentalClass);
  const vehicle = models[0];
  return {
    ...rentalClass,
    vehicle,
    modelLabel:
      models.length > 1 ? `${vehicle.name} oder ähnlich` : vehicle.name,
  };
});

export function getCategory(code: string | null | undefined) {
  return categories.find((category) => category.code === code);
}

export function licenseText(months: number) {
  return months > 0
    ? `Führerschein seit ${months} Monaten`
    : "Führerschein ohne Mindestdauer";
}

/** z. B. „ab 19 Jahren · Führerschein seit 18 Monaten" */
export function requirementText(rentalClass: RentalClass) {
  return `ab ${rentalClass.minAge} Jahren · ${licenseText(rentalClass.minLicenseMonths)}`;
}
