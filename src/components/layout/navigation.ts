// "Home" and the vehicle-catalogue route are deliberately not nav items —
// the logo alone routes to "/", and the catalogue is reached via the header
// button and the homepage hero CTAs (design spec §5, §7).
export const primaryNavigation = [
  { href: '/sell-your-vehicle', label: 'Sell Your Vehicle' },
  { href: '/request-a-vehicle', label: 'Request a Vehicle' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/about-us', label: 'About Us' },
  { href: '/contact-us', label: 'Contact Us' },
] as const

export const legalNavigation = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/cookie-policy', label: 'Cookie Policy' },
  { href: '/terms-and-conditions', label: 'Terms & Conditions' },
] as const
