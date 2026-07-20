'use client'

import type { Route } from 'next'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import { ButtonLink } from '@/components/ui/button'
import type { SiteSettings } from '@/features/settings/domain/site-settings'

import { primaryNavigation } from './navigation'

type MobileNavigationProps = Readonly<{
  settings: SiteSettings | null
}>

export function MobileNavigation({ settings }: MobileNavigationProps) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.querySelector<HTMLElement>('button, a')?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('button, a'),
      )
      const first = focusable[0]
      const last = focusable.at(-1)

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="rounded-button text-navy-900 inline-flex size-11 items-center justify-center lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </button>
      {open
        ? createPortal(
            <div className="fixed inset-0 z-[100] h-dvh w-screen overflow-hidden lg:hidden">
              <button
                type="button"
                className="mobile-menu-backdrop bg-navy-900/65 absolute inset-0 size-full backdrop-blur-[2px]"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              />
              <div
                ref={dialogRef}
                id="mobile-navigation"
                role="dialog"
                aria-modal="true"
                aria-label="Main menu"
                className="mobile-menu-sheet sm:rounded-l-sheet absolute inset-y-0 right-0 flex h-dvh w-full flex-col overflow-y-auto overscroll-contain bg-white px-5 py-4 shadow-xl sm:max-w-sm sm:px-6 sm:py-6"
              >
                <div className="flex shrink-0 items-center justify-between">
                  <span className="font-display text-navy-900 text-xl font-bold">
                    Menu
                  </span>
                  <button
                    type="button"
                    className="rounded-button inline-flex size-11 items-center justify-center"
                    aria-label="Close menu"
                    onClick={() => {
                      setOpen(false)
                      triggerRef.current?.focus()
                    }}
                  >
                    <CloseIcon />
                  </button>
                </div>
                <div className="mt-4 shrink-0 space-y-3 sm:mt-6">
                  <ButtonLink
                    href="/vehicles-for-sale"
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    View Vehicles
                  </ButtonLink>
                  <ButtonLink
                    href="/#featured-vehicles"
                    variant="secondary"
                    className="w-full"
                    onClick={() => setOpen(false)}
                  >
                    Featured Vehicles
                  </ButtonLink>
                </div>
                <nav className="mt-4 shrink-0 sm:mt-6" aria-label="Mobile">
                  <ul>
                    {primaryNavigation.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href as Route}
                          aria-current={
                            pathname === item.href ? 'page' : undefined
                          }
                          className="text-navy-900 aria-[current=page]:text-navy-600 flex min-h-12 items-center border-b border-slate-100 font-semibold"
                          onClick={() => setOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-auto shrink-0 space-y-3 border-t border-slate-200 pt-5">
                  {settings?.phone ? (
                    <ButtonLink
                      href={`tel:${settings.phone}`}
                      variant="secondary"
                      className="w-full"
                      external
                    >
                      Call {settings.phone}
                    </ButtonLink>
                  ) : null}
                  {settings?.whatsappHref ? (
                    <ButtonLink
                      href={settings.whatsappHref}
                      variant="whatsapp"
                      className="w-full"
                      external
                    >
                      WhatsApp us
                    </ButtonLink>
                  ) : null}
                  {settings?.email ? (
                    <a
                      className="text-navy-600 block py-2 underline"
                      href={`mailto:${settings.email}`}
                    >
                      {settings.email}
                    </a>
                  ) : null}
                  {settings?.openingHours ? (
                    <p className="text-sm text-slate-600">
                      {settings.openingHours}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path
        d="M4 6h16M4 12h16M4 18h16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
      <path
        d="m6 6 12 12M18 6 6 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
