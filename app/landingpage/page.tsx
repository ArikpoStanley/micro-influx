import ClientsReviewSection from "./components/ClientsReviewSection";
import CTASection from "./components/CTASection";
import FAQSection from "./components/FAQSection";
import HeroSection from "./components/HeroSection";
import HowSection from "./components/HowSection";
import NewsletterSection from "./components/NewsletterSection";
import WhySection from "./components/WhySection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col gap-16 minDesktop:gap-28">
      <HeroSection />
      <WhySection />
      <HowSection />
      <CTASection />
      {/* <ClientsReviewSection />
      <FAQSection />
      <NewsletterSection /> */}
    </main>
  );
}
