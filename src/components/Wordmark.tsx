import { siteConfig } from '@/config/site'

/** Business name with its first word in script. Scales with the parent's font size. */
export function Wordmark() {
  const [first, ...rest] = siteConfig.businessName.split(' ')

  return (
    <span className="inline-flex items-baseline whitespace-nowrap leading-none">
      {/* Padding keeps the script's swashes inside the gradient's clipping box. */}
      <span className="gold-text font-script text-[1.5em] leading-none px-[0.14em] -mx-[0.14em] py-[0.15em] -my-[0.15em]">
        {first}
      </span>
      {rest.length > 0 && (
        <span className="gold-text ml-[0.14em] font-bold tracking-tight">{` ${rest.join(' ')}`}</span>
      )}
    </span>
  )
}
