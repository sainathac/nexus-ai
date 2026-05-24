import { BlogList, PageHero } from "@/components/sections";

export default function BlogPage() {
  return (
    <main>
      <PageHero page="blog" />
      <BlogList />
    </main>
  );
}
