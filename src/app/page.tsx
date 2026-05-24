import {
  ChecklistSection,
  DashboardPreview,
  FeatureGrid,
  Hero,
  PricingSection,
  Testimonials,
} from "@/components/sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureGrid />
      <DashboardPreview />
      <ChecklistSection />
      <PricingSection />
      <Testimonials />
    </main>
  );
}
