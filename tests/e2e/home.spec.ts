import { expect, test } from '@playwright/test'

test.describe('application shell', () => {
  test('serves the homepage', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Find Your Next Car or Truck with Confidence',
      }),
    ).toBeVisible()
    await expect(
      page.getByRole('link', {
        name: 'WhatsApp Calculative Automotive on +44 7869 701476',
      }),
    ).toHaveAttribute('href', 'https://wa.me/447869701476')
    await expect(
      page.getByRole('link', { name: 'WhatsApp +44 7869 701476' }).first(),
    ).not.toBeInViewport()
    await expect(page.getByRole('contentinfo')).toBeVisible()
  })

  test('omits Home and Vehicles For Sale from the primary nav', async ({
    page,
  }) => {
    await page.goto('/')

    await expect(
      page.getByRole('navigation', { name: 'Main' }).getByRole('link', {
        name: 'Home',
        exact: true,
      }),
    ).toHaveCount(0)
    await expect(
      page
        .getByRole('navigation', { name: 'Main' })
        .getByRole('link', { name: 'Vehicles For Sale' }),
    ).toHaveCount(0)
    await expect(
      page.getByRole('banner').getByRole('link', { name: /44 7869 701476/ }),
    ).toHaveAttribute('href', 'tel:+447869701476')
  })

  test('routes the hero\'s "View Vehicles" CTA to the catalogue', async ({
    page,
  }) => {
    await page.goto('/')

    // The header also carries a persistent "View Vehicles" button to the
    // same destination — scope to the hero (main landmark) specifically.
    await page
      .getByRole('main')
      .getByRole('link', { name: 'View Vehicles' })
      .first()
      .click()

    await expect(page).toHaveURL('/vehicles-for-sale')
  })

  test('offers View Vehicles in the mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await page.getByRole('button', { name: 'Open menu' }).click()
    const menu = page.getByRole('dialog', { name: 'Main menu' })

    await expect(
      menu.getByRole('link', { name: 'View Vehicles' }),
    ).toBeVisible()
    await expect(
      menu.getByRole('link', { name: 'Featured Vehicles' }),
    ).toHaveCount(0)

    await menu.getByRole('link', { name: 'View Vehicles' }).click()

    await expect(page).toHaveURL('/vehicles-for-sale')
    await expect(menu).not.toBeVisible()
  })

  test('includes sell and contact forms on the homepage', async ({ page }) => {
    await page.goto('/#sell')

    await expect(page.getByLabel('Make')).toBeVisible()
    await expect(page.getByLabel('Mileage (km)')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Get a Price For Your Vehicle' }),
    ).toBeDisabled()

    await page.goto('/#contact')

    await expect(page.getByLabel('Subject')).toBeVisible()
    await expect(page.getByLabel('Message')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Send Message' }),
    ).toBeDisabled()
  })

  test('declares the document language', async ({ page }) => {
    await page.goto('/')

    await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB')
  })

  test('exposes a skip link as the first focusable element', async ({
    page,
  }) => {
    await page.goto('/')

    await page.keyboard.press('Tab')

    await expect(
      page.getByRole('link', { name: 'Skip to main content' }),
    ).toBeFocused()
  })
})
