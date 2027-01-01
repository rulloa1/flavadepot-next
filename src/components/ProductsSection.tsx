import { siteConfig } from '@/config/site'

export function ProductsSection() {
  return (
    <section id="products" className="w-full py-24 sm:py-32">
      <div className="shell">
        <h2 className="text-3xl font-bold tracking-tight text-bone sm:text-5xl">What we carry</h2>

        <ul className="mt-12 border-b border-gold/25">
          {siteConfig.services.map(({ title, description }) => (
            <li
              key={title}
              className="grid gap-3 border-t border-gold/25 py-8 md:grid-cols-2 md:items-baseline md:gap-12 md:py-10"
            >
              <h3 className="gold-text pb-1 text-4xl font-bold tracking-tight sm:text-6xl">{title}</h3>
              <p className="max-w-md text-lg leading-relaxed text-ash">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
