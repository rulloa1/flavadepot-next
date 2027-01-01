import type { Metadata } from 'next'
import '@fontsource-variable/space-grotesk'
import '@fontsource/pinyon-script'
import './globals.css'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.businessName} | ${siteConfig.heroHeadline}`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description: siteConfig.heroSubheadline,
  openGraph: {
    title: siteConfig.businessName,
    description: siteConfig.heroSubheadline,
    siteName: siteConfig.businessName,
    locale: siteConfig.locale,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.businessName,
    description: siteConfig.heroSubheadline,
  },
  robots: {
    index: siteConfig.isReadyForPublicLaunch,
    follow: siteConfig.isReadyForPublicLaunch,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = siteConfig.isReadyForPublicLaunch
    ? {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: siteConfig.businessName,
        image: `${siteConfig.url}${siteConfig.logo}`,
        '@id': siteConfig.url,
        url: siteConfig.url,
        telephone: siteConfig.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address,
          addressLocality: siteConfig.city,
          addressRegion: siteConfig.state,
          postalCode: siteConfig.zip,
          addressCountry: 'US',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
            opens: '09:00',
            closes: '22:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Friday', 'Saturday'],
            opens: '10:00',
            closes: '23:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Sunday',
            opens: '10:00',
            closes: '20:00',
          },
        ],
        sameAs: Object.values(siteConfig.socialLinks).filter(Boolean),
      }
    : null

  return (
    <html lang="en" className="dark">
      <body
        className="flex min-h-screen flex-col antialiased"
      >
        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --primary-color: ${siteConfig.primaryColor};
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}
