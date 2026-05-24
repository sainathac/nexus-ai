import { ChecklistSection, FeatureGrid, PageHero } from "@/components/sections";

export default function FeaturesPage() {
  return (
    <main>
      <PageHero page="features" />
      <FeatureGrid compact />
      <ChecklistSection />
    </main>
  );
}
