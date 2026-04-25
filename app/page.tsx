// app/page.tsx

import { Footer } from "./components/Layout/Footer";
import { Navbar } from "./components/Layout/Navbar";
import { BlueFeatureBlock } from "./components/sections/BlueFeatureBlock";
import { DataRows } from "./components/sections/DataRows";
import { FaqSection } from "./components/sections/FaqSection";
import { GridSections } from "./components/sections/GridSections";
import { HeroSection } from "./components/sections/HeroSection";
import { MethodologySections } from "./components/sections/MethodologySections";
import { ProcessViews } from "./components/sections/ProcessViews";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* 1. Global Navigation */}
      <Navbar />

      <main>
        {/* 2. Hero Header */}
        <HeroSection />

        {/* 3. Stats & Logos */}
        <DataRows />

        {/* 4. Process Timeline */}
        <ProcessViews />

        {/* 5. Domain & Course Data Grids */}
        <GridSections />

        {/* 6. Highlighted Feature Block */}
        <BlueFeatureBlock />

        <MethodologySections />

        {/* 7. Interactive FAQs */}
        <FaqSection />
      </main>

      {/* 8. Final CTA & Global Footer */}
      <Footer />
    </div>
  );
}