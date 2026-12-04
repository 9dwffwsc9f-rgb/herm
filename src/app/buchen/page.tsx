import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/booking/booking-wizard";

export const metadata: Metadata = {
  title: "Buchen",
  description: "Mietwagen bei Herm in wenigen Schritten reservieren.",
};

function BookingSkeleton() {
  return (
    <div
      className="container-page py-14"
      aria-busy="true"
      aria-label="Buchung wird geladen"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div className="h-80 animate-pulse bg-panel" />
        <div className="h-64 animate-pulse bg-panel" />
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<BookingSkeleton />}>
      <BookingWizard />
    </Suspense>
  );
}
