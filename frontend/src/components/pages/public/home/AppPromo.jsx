import { Card } from "@/components/ui/card";
import AppPromoContent from "./appPromo/AppPromoContent";
import MobileMockup from "./appPromo/MobileMockup";

export default function AppPromo() {
  return (
    <section className="bg-white px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <Card className="relative overflow-hidden rounded-[2rem] border border-orange-200/60 bg-linear-to-br from-orange-500 via-orange-500 to-orange-600 py-0 ring-0 shadow-2xl shadow-orange-500/20 sm:rounded-[2.25rem] lg:rounded-[2.5rem]">
          {/* Background decoration */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-2xl sm:-left-32 sm:-top-32 sm:h-96 sm:w-96" />
          <div className="pointer-events-none absolute -bottom-32 -right-16 h-72 w-72 rounded-full bg-orange-300/25 blur-3xl sm:-bottom-40 sm:-right-20 sm:h-112 sm:w-md" />
          <div className="pointer-events-none absolute right-1/3 top-10 hidden h-40 w-40 rounded-full bg-white/10 blur-3xl sm:block" />

          <div className="relative grid items-center gap-8 px-4 py-6 sm:gap-10 sm:px-8 sm:py-8 md:px-10 md:py-10 lg:grid-cols-[1fr_0.85fr] lg:gap-8 lg:px-14 lg:py-12">
            {/* Left Content */}
            <AppPromoContent />

            {/* Right Visual Phone Mockup */}
            <MobileMockup />
          </div>
        </Card>
      </div>
    </section>
  );
}
