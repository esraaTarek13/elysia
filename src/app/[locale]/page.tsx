import HeroHighlights from "@/components/pages/home/HeroHighlights";
import HeroSlider from "@/components/pages/home/HeroSlider";
import Hero from "@/components/ui/Hero";

export default function HomePage() {
  return (
    <>
      <Hero size="lg" overlay="directional">
        <HeroSlider />
      </Hero>
      <HeroHighlights />
    </>
  );
}
