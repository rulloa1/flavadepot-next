import Link from 'next/link'
import { siteConfig } from '@/config/site'

export function CTASection() {
  return (
    <section className="w-full border-t border-gold/20 py-24 sm:py-32">
      <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-bone sm:text-5xl">Questions? Get in touch</h2>
          <p className="mt-4 text-lg text-ash">
            Call or email {siteConfig.businessName} and we&apos;ll get back to you.
          </p>
        </div>
        <Link href="/contact" className="btn-gold shrink-0">
          Contact us
        </Link>
      </div>
    </section>
  )
}
