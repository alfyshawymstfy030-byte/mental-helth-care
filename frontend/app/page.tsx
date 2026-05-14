import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import FeaturedTherapists from "@/components/sections/FeaturedTherapists";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--color-brand-white)] flex flex-col">
      <Hero />
      <HowItWorks />
      <FeaturedTherapists />
      <Footer />
    </main>
  );
}
