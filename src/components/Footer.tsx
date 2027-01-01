import Link from 'next/link'
import { ContactDetails } from '@/components/ContactDetails'
import { Wordmark } from '@/components/Wordmark'
import { siteConfig } from '@/config/site'

export function Footer() {
  const socialLinks = Object.entries(siteConfig.socialLinks).filter(([, url]) => Boolean(url))

  return (
    <footer className="border-t border-gold/20 text-ash py-12">
      <div className="shell grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="mb-5 text-3xl">
            <Wordmark />
          </p>
          <p className="mb-4 max-w-xs">{siteConfig.heroSubheadline}</p>
          {socialLinks.length > 0 && (
            <div className="flex gap-4">
              {socialLinks.map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light transition-colors capitalize"
                >
                  {platform}
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold text-bone">Explore</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/#products" className="hover:text-gold-light transition-colors">
                Products
              </Link>
            </li>
            <li>
              <Link href="/#about" className="hover:text-gold-light transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold-light transition-colors">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold text-bone">Contact</h2>
          <ContactDetails />
        </div>
      </div>

      <div className="shell mt-12 text-sm">
        <p className="border-t border-gold/20 pt-8 text-center">&copy; {new Date().getFullYear()} {siteConfig.businessName}.</p>
      </div>
    </footer>
  )
}
