import { DashboardPreview, PageHero, SectionIntro } from "@/components/sections";

export default function AboutPage() {
  return (
    <main>
      <PageHero page="about" />
      <section className="section pt-0">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionIntro
            eyebrow="Principles"
            title="Nexus AI is designed for accountable acceleration."
            description="We believe AI platforms should make teams faster without hiding risk. Every product decision starts with observability, permissioning, and operator trust."
          />
        </div>
      </section>
      <DashboardPreview />
    </main>
  );
}
