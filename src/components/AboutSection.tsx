import { siteConfig } from '@/config/site'

export function AboutSection() {
  return (
    <section id="about" className="w-full border-t border-gold/20 bg-[#0d0a06] py-24 sm:py-32">
      <div className="shell grid gap-6 md:grid-cols-2 md:gap-12">
        <h2 className="text-3xl font-bold tracking-tight text-bone sm:text-5xl">
          About {siteConfig.businessName}
        </h2>
        <p className="max-w-prose text-lg leading-relaxed text-ash">
          This is an early storefront design concept for {siteConfig.businessName}. Its business story,
          verified service area, and inventory policies are still being prepared for launch.
        </p>
      </div>
    </section>
  )
}
