import type { Route } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

import type { SiteSettings } from '@/features/settings/domain/site-settings'

import { Container } from './container'
import { legalNavigation, primaryNavigation } from './navigation'

type SiteFooterProps = Readonly<{
  settings: SiteSettings | null
}>

export function SiteFooter({ settings }: SiteFooterProps) {
  const businessName = settings?.businessName ?? 'Calculative Automotive'

  return (
    <footer className="bg-navy-900 text-white">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-xl font-semibold">{businessName}</h2>
          {settings?.footerText ? (
            <p className="mt-3 text-sm text-slate-200">{settings.footerText}</p>
          ) : null}
          {settings?.appointmentNotice ? (
            <p className="mt-3 text-sm font-semibold text-white">
              {settings.appointmentNotice}
            </p>
          ) : null}
          <SocialLinks settings={settings} />
        </div>
        <FooterColumn title="Explore">
          {primaryNavigation.map((item) => (
            <li key={item.href}>
              <Link
                className="hover:text-white hover:underline"
                href={item.href as Route}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Contact">
          {settings?.phone ? (
            <li>
              <a
                className="hover:text-white hover:underline"
                href={`tel:${settings.phone}`}
              >
                {settings.phone}
              </a>
            </li>
          ) : null}
          {settings?.whatsappHref ? (
            <li>
              <a
                className="hover:text-white hover:underline"
                href={settings.whatsappHref}
              >
                WhatsApp {settings.whatsappNumber}
              </a>
            </li>
          ) : null}
          {settings?.email ? (
            <li>
              <a
                className="hover:text-white hover:underline"
                href={`mailto:${settings.email}`}
              >
                {settings.email}
              </a>
            </li>
          ) : null}
          {settings?.addressLines.map((line) => (
            <li key={line}>{line}</li>
          ))}
          {settings?.openingHours ? <li>{settings.openingHours}</li> : null}
        </FooterColumn>
        <FooterColumn title="Legal & company">
          {legalNavigation.map((item) => (
            <li key={item.href}>
              <Link
                className="hover:text-white hover:underline"
                href={item.href as Route}
              >
                {item.label}
              </Link>
            </li>
          ))}
          {settings?.vatNumber ? <li>VAT No {settings.vatNumber}</li> : null}
          {settings?.companyRegNumber ? (
            <li>Company Reg No {settings.companyRegNumber}</li>
          ) : null}
        </FooterColumn>
      </Container>
      <div className="border-t border-white/20">
        <Container className="py-5 text-sm text-slate-200">
          © {new Date().getFullYear()}{' '}
          {settings?.organisationLegalName ?? businessName}. All rights
          reserved.
        </Container>
      </div>
    </footer>
  )
}

type FooterColumnProps = Readonly<{
  title: string
  children: ReactNode
}>

function FooterColumn({ children, title }: FooterColumnProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm text-slate-200">{children}</ul>
    </div>
  )
}

function SocialLinks({ settings }: SiteFooterProps) {
  if (!settings?.socialLinks.facebook && !settings?.socialLinks.linkedin) {
    return null
  }

  return (
    <div className="mt-4 flex gap-4 text-sm">
      {settings.socialLinks.facebook ? (
        <a className="underline" href={settings.socialLinks.facebook}>
          Facebook
        </a>
      ) : null}
      {settings.socialLinks.linkedin ? (
        <a className="underline" href={settings.socialLinks.linkedin}>
          LinkedIn
        </a>
      ) : null}
    </div>
  )
}
