import { siteConfig } from '@/config/site'

export function ContactDetails() {
  const { phone, email, city, state } = siteConfig
  const linkClass = 'hover:text-white transition-colors underline-offset-4 hover:underline'

  return (
    <ul className="space-y-2">
      <li>
        {phone.trim() ? (
          <a href={`tel:+1${phone.replace(/\D/g, '')}`} className={linkClass}>
            {phone}
          </a>
        ) : (
          <span>{phone}</span>
        )}
      </li>
      <li>
        <a href={`mailto:${encodeURIComponent(email)}`} className={linkClass}>
          {email}
        </a>
      </li>
      <li>
        {city}, {state}
      </li>
    </ul>
  )
}
