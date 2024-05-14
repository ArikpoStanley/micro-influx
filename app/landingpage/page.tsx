import HeroSection from "./components/HeroSection";
import WhySection from "./components/WhySection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col gap-28">
      <HeroSection />
      <WhySection />
    </main>
  );
}
