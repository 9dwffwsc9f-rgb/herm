import Image from "next/image";
import type { Vehicle } from "@/lib/fleet";
import { CarIllustration } from "./car-illustration";

/**
 * Foto des Fahrzeugs, sonst die Zeichnung der Karosserieform.
 * Die Fotos haben weißen Grund; "multiply" lässt ihn auf grauen Flächen verschwinden.
 */
export function VehicleImage({
  vehicle,
  sizes,
  className = "",
}: {
  vehicle: Vehicle;
  /** Dargestellte Breite für die Auswahl der Bildgröße, z. B. "22rem" */
  sizes: string;
  className?: string;
}) {
  if (!vehicle.image)
    return <CarIllustration body={vehicle.body} className={className} />;

  return (
    <Image
      src={vehicle.image}
      alt=""
      sizes={sizes}
      className={`h-auto mix-blend-multiply ${className}`}
    />
  );
}
