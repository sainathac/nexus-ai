import { DashboardPreview, PageHero } from "@/components/sections";

export default function DashboardPage() {
  return (
    <main>
      <PageHero page="dashboard" />
      <DashboardPreview />
    </main>
  );
}
