import { Metadata } from 'next'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ContactDetails } from '@/components/ContactDetails'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Call or email ${siteConfig.businessName} in ${siteConfig.city}, ${siteConfig.state}.`,
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="w-full flex-1">
        <div className="shell grid gap-12 py-20 sm:py-32 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-bone sm:text-6xl">
              Contact {siteConfig.businessName}
            </h1>
            <p className="mt-5 text-lg text-ash">Call or email and we&apos;ll get back to you.</p>
          </div>

          <div className="border-t border-gold/25 pt-8 text-xl text-gold-light sm:text-2xl md:border-l md:border-t-0 md:pl-12 md:pt-2">
            <ContactDetails />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
