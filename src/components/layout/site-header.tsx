import type { Route } from 'next'
import Link from 'next/link'

import { ButtonLink } from '@/components/ui/button'
import type { SiteSettings } from '@/features/settings/domain/site-settings'

import { Container } from './container'
import { MobileNavigation } from './mobile-navigation'
import { primaryNavigation } from './navigation'

type SiteHeaderProps = Readonly<{
  settings: SiteSettings | null
}>

export function SiteHeader({ settings }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <Container className="flex min-h-16 items-center gap-5">
        <Link
          href="/"
          className="font-display text-navy-900 shrink-0 text-xl font-bold"
          aria-label="Calculative Automotive home"
        >
          Calculative <span className="text-navy-600">Automotive</span>
        </Link>
        <nav className="ml-auto hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-5">
            {primaryNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href as Route}
                  className="text-navy-900 hover:text-navy-600 py-3 text-sm font-semibold hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          {settings?.phone ? (
            <a
              href={`tel:${settings.phone}`}
              className="text-navy-700 hidden min-h-11 items-center font-semibold xl:inline-flex"
            >
              {settings.phone}
            </a>
          ) : null}
          <div className="hidden items-center gap-2 xl:flex">
            <ButtonLink href="/vehicles-for-sale">View Vehicles</ButtonLink>
            <ButtonLink href="/#featured-vehicles" variant="secondary">
              Featured Vehicles
            </ButtonLink>
          </div>
          {settings?.phone ? (
            <a
              href={`tel:${settings.phone}`}
              className="rounded-button text-navy-700 inline-flex size-11 items-center justify-center lg:hidden"
              aria-label={`Call ${settings.phone}`}
            >
              <PhoneIcon />
            </a>
          ) : null}
          <MobileNavigation settings={settings} />
        </div>
      </Container>
    </header>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5C3 13.6 10.4 21 19.5 21a1.5 1.5 0 0 0 1.5-1.5V17l-4-1-1.2 2c-4.2-1.8-8-5.6-9.8-9.8L8 7 7 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}
