import { siteConfig } from '@/config/site'

export function ContactDetails() {
  const { phone, email, city, state } = siteConfig
  const linkClass = 'inline-block break-all py-1 underline-offset-4 transition-colors hover:text-gold-light hover:underline'

  return (
    <ul className="space-y-2">
      <li>
        <a href={`tel:+1${phone.replace(/\D/g, '')}`} className={linkClass}>
          {phone}
        </a>
      </li>
      <li>
        <a href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>
      </li>
      <li>
        {city}, {state}
      </li>
    </ul>
  )
}
