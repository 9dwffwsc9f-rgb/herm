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
      className="container-page py-8 sm:py-12"
      aria-busy="true"
      aria-label="Buchung wird geladen"
    >
      <div className="h-8 rounded-full bg-sand-100" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="card h-96 animate-pulse" />
        <div className="card h-72 animate-pulse" />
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
