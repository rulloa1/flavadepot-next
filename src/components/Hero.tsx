import Link from 'next/link'
import { Smoke } from '@/components/Smoke'
import { Wordmark } from '@/components/Wordmark'
import { siteConfig } from '@/config/site'

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] w-full items-center overflow-hidden">
      <Smoke />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />

      <div className="shell relative py-16 text-center">
        <h1>
          <span className="block text-[clamp(2.5rem,14.5vw,11rem)]">
            <Wordmark />
          </span>
          <span className="mt-6 block text-balance text-2xl font-medium text-bone sm:text-4xl">
            {siteConfig.heroHeadline}
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ash">
          {siteConfig.heroSubheadline}
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link href="/#products" className="btn-gold">
            See what we carry
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
