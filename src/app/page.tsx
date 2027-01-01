import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProductsSection } from "@/components/ProductsSection";
import { AboutSection } from "@/components/AboutSection";
import { GoogleMapEmbed } from "@/components/GoogleMapEmbed";
import { CTASection } from "@/components/CTASection";
import { siteConfig } from "@/config/site";

export const revalidate = 3600; // HTML gets re-generated in background every hour if requested.

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 w-full flex flex-col items-center">
        <Hero />
        <ProductsSection />
        <AboutSection />

        {siteConfig.googleMapsEmbed && (
          <section className="w-full border-t border-gold/20 py-24">
            <div className="shell">
              <h2 className="mb-8 text-3xl font-bold tracking-tight text-bone sm:text-5xl">
                Find Us
              </h2>
              <GoogleMapEmbed />
            </div>
          </section>
        )}

        <CTASection />
      </main>
      <Footer />
    </>
  );
}