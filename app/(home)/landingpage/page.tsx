import CTASection from "@/components/pages/landing-page/CTASection";
import ClientsReviewSection from "@/components/pages/landing-page/ClientsReviewSection";
import FAQSection from "@/components/pages/landing-page/FAQSection";
import HeroSection from "@/components/pages/landing-page/HeroSection";
import HowSection from "@/components/pages/landing-page/HowSection";
import NewsletterSection from "@/components/pages/landing-page/NewsletterSection";
import WhySection from "@/components/pages/landing-page/WhySection";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col gap-16 minDesktop:gap-28">
      <HeroSection />
      <WhySection />
      <HowSection />
      <CTASection />
      <ClientsReviewSection />
      <FAQSection />
      <NewsletterSection />
    </main>
  );
}
