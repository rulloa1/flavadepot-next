import Link from 'next/link'
import { Wordmark } from '@/components/Wordmark'
import { siteConfig } from '@/config/site'

const links = [
  { href: '/#products', label: 'Products' },
  { href: '/#about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gold/20 bg-night/85 backdrop-blur-md">
      <div className="shell flex h-18 items-center justify-between gap-2">
        <Link href="/" aria-label={`${siteConfig.businessName} home`} className="text-base min-[360px]:text-xl sm:text-2xl">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="flex items-center gap-2 min-[360px]:gap-4 sm:gap-9">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="py-3 text-sm font-medium text-ash transition-colors hover:text-gold-light sm:text-base"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
