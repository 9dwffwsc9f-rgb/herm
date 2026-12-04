// Beispieldaten – Modelle, Preise und Ausstattung bitte durch die echte Flotte ersetzen.

export type BodyType =
  | "kleinwagen"
  | "limousine"
  | "kombi"
  | "suv"
  | "transporter";

export type Category =
  | "Kleinwagen"
  | "Kompakt"
  | "Limousine"
  | "Kombi"
  | "SUV"
  | "Van";

export type Vehicle = {
  id: string;
  name: string;
  category: Category;
  body: BodyType;
  pricePerDay: number;
  seats: number;
  doors: number;
  bags: number;
  transmission: "Automatik" | "Schaltung";
  drive: "Benzin" | "Diesel" | "Elektro" | "Hybrid";
  /** Reichweite (Elektro) oder Besonderheit, als kurze Zeile */
  highlight: string;
  features: string[];
  popular?: boolean;
};

export const categories: Category[] = [
  "Kleinwagen",
  "Kompakt",
  "Limousine",
  "Kombi",
  "SUV",
  "Van",
];

export const fleet: Vehicle[] = [
  {
    id: "vw-polo",
    name: "VW Polo",
    category: "Kleinwagen",
    body: "kleinwagen",
    pricePerDay: 39,
    seats: 5,
    doors: 5,
    bags: 2,
    transmission: "Schaltung",
    drive: "Benzin",
    highlight: "Wendig in der Stadt, sparsam auf der Strecke",
    features: ["Klimaanlage", "Apple CarPlay", "Einparkhilfe"],
    popular: true,
  },
  {
    id: "opel-corsa-electric",
    name: "Opel Corsa Electric",
    category: "Kleinwagen",
    body: "kleinwagen",
    pricePerDay: 45,
    seats: 5,
    doors: 5,
    bags: 2,
    transmission: "Automatik",
    drive: "Elektro",
    highlight: "Bis zu 400 km Reichweite, lokal emissionsfrei",
    features: ["Klimaautomatik", "Schnellladen", "Rückfahrkamera"],
  },
  {
    id: "vw-golf",
    name: "VW Golf",
    category: "Kompakt",
    body: "kleinwagen",
    pricePerDay: 52,
    seats: 5,
    doors: 5,
    bags: 3,
    transmission: "Automatik",
    drive: "Benzin",
    highlight: "Der Allrounder für jeden Tag",
    features: ["Klimaautomatik", "Navigation", "Tempomat"],
    popular: true,
  },
  {
    id: "bmw-3er",
    name: "BMW 3er Limousine",
    category: "Limousine",
    body: "limousine",
    pricePerDay: 89,
    seats: 5,
    doors: 4,
    bags: 3,
    transmission: "Automatik",
    drive: "Diesel",
    highlight: "Souverän auf langen Geschäftsreisen",
    features: ["Ledersitze", "Navigation", "Adaptiver Tempomat"],
    popular: true,
  },
  {
    id: "tesla-model-3",
    name: "Tesla Model 3",
    category: "Limousine",
    body: "limousine",
    pricePerDay: 95,
    seats: 5,
    doors: 4,
    bags: 3,
    transmission: "Automatik",
    drive: "Elektro",
    highlight: "Bis zu 510 km Reichweite, in 25 Minuten geladen",
    features: ["Autopilot", "Glasdach", "Premium-Sound"],
  },
  {
    id: "audi-a4-avant",
    name: "Audi A4 Avant",
    category: "Kombi",
    body: "kombi",
    pricePerDay: 79,
    seats: 5,
    doors: 5,
    bags: 4,
    transmission: "Automatik",
    drive: "Diesel",
    highlight: "Viel Platz für Familie und Gepäck",
    features: ["Klimaautomatik", "Navigation", "Elektrische Heckklappe"],
  },
  {
    id: "mercedes-c-t-modell",
    name: "Mercedes C-Klasse T-Modell",
    category: "Kombi",
    body: "kombi",
    pricePerDay: 92,
    seats: 5,
    doors: 5,
    bags: 4,
    transmission: "Automatik",
    drive: "Hybrid",
    highlight: "Komfortabel, leise, sparsam",
    features: ["Ledersitze", "360°-Kamera", "Sitzheizung"],
  },
  {
    id: "vw-tiguan",
    name: "VW Tiguan",
    category: "SUV",
    body: "suv",
    pricePerDay: 85,
    seats: 5,
    doors: 5,
    bags: 4,
    transmission: "Automatik",
    drive: "Benzin",
    highlight: "Hohe Sitzposition, viel Übersicht",
    features: ["Allrad", "Navigation", "Anhängerkupplung"],
    popular: true,
  },
  {
    id: "bmw-x5",
    name: "BMW X5",
    category: "SUV",
    body: "suv",
    pricePerDay: 139,
    seats: 5,
    doors: 5,
    bags: 5,
    transmission: "Automatik",
    drive: "Hybrid",
    highlight: "Oberklasse-Komfort für die große Tour",
    features: ["Allrad", "Panoramadach", "Head-up-Display"],
  },
  {
    id: "mercedes-vito-tourer",
    name: "Mercedes Vito Tourer",
    category: "Van",
    body: "transporter",
    pricePerDay: 119,
    seats: 9,
    doors: 5,
    bags: 6,
    transmission: "Automatik",
    drive: "Diesel",
    highlight: "Neun Sitze für Team, Verein oder Großfamilie",
    features: ["Klimaanlage", "Navigation", "Schiebetüren beidseitig"],
  },
];

export function getVehicle(id: string | null | undefined) {
  return fleet.find((vehicle) => vehicle.id === id);
}
