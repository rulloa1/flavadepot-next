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
      <main className="flex-1 w-full bg-stone-950">
        <div className="container mx-auto px-4 py-24">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl mb-6">
              Contact {siteConfig.businessName}
            </h1>
            <p className="text-lg text-stone-300">Call or email and we&apos;ll get back to you.</p>
          </div>

          <section className="max-w-3xl mx-auto bg-stone-900 border border-stone-800 p-8 rounded-2xl text-lg text-stone-300">
            <h2 className="text-2xl font-semibold text-white mb-6">Get in touch</h2>
            <ContactDetails />
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
