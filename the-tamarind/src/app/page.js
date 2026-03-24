import { FamousItems } from "@/components/FamousItems";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <FamousItems />
      <MenuSection />
    </main>
  );
}
