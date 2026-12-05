// Fahrzeugklassen und Modelle von Herm.
// Mindestalter, Führerscheindauer, Leistung und Höchstgeschwindigkeit stammen von Herm.
// Die Tagespreise sind PLATZHALTER und müssen noch festgelegt werden.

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
};

export const classGroups: ClassGroup[] = ["Compact", "Sedan", "Special"];

const CE: RentalClass = {
  code: "CE",
  name: "Compact Elite",
  group: "Compact",
  minAge: 18,
  minLicenseMonths: 0,
  pricePerDay: 79,
};
const CES: RentalClass = {
  code: "CES",
  name: "Compact Elite Sport",
  group: "Compact",
  minAge: 18,
  minLicenseMonths: 12,
  pricePerDay: 129,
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
};

export const rentalClasses: RentalClass[] = [CE, CES, SE, SES, SEP, GA, GB, GC];

export type Vehicle = {
  id: string;
  name: string;
  body: BodyType;
  ps: number;
  /** Höchstgeschwindigkeit in km/h */
  vmax: number;
  rentalClass: RentalClass;
  /** In der Liste von Herm mit * markiert – Bedeutung noch offen, bisher ohne Wirkung. */
  starred?: boolean;
  /** Auf der Startseite zeigen */
  featured?: boolean;
};

export const fleet: Vehicle[] = [
  {
    id: "bmw-120i",
    name: "BMW 1er 120i",
    body: "kompakt",
    ps: 170,
    vmax: 226,
    rentalClass: CE,
    starred: true,
    featured: true,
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
    starred: true,
    featured: true,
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
  },
  {
    id: "bmw-m350",
    name: "BMW 3er M350 xDrive",
    body: "limousine",
    ps: 433,
    vmax: 250,
    rentalClass: SES,
  },
  {
    id: "bmw-m3",
    name: "BMW M3 xDrive",
    body: "limousine",
    ps: 530,
    vmax: 275,
    rentalClass: SEP,
    featured: true,
  },
  {
    id: "bmw-m2",
    name: "BMW M2",
    body: "coupe",
    ps: 480,
    vmax: 275,
    rentalClass: GA,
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
    featured: true,
  },
];

export function getVehicle(id: string | null | undefined) {
  return fleet.find((vehicle) => vehicle.id === id);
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
