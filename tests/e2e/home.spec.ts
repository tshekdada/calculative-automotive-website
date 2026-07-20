import { expect, test } from '@playwright/test'

test.describe('application shell', () => {
  test('serves the homepage', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { level: 1, name: 'Calculative Automotive' }),
    ).toBeVisible()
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
      .click()

    await expect(page).toHaveURL('/vehicles-for-sale')
  })

  test('scrolls "Featured Vehicles" to the on-page featured section', async ({
    page,
  }) => {
    await page.goto('/')

    await page
      .getByRole('main')
      .getByRole('link', { name: 'Featured Vehicles' })
      .click()

    await expect(page).toHaveURL('/#featured-vehicles')
    await expect(
      page.getByRole('heading', { level: 2, name: 'Latest Trucks In Stock' }),
    ).toBeInViewport()
  })

  test('offers View Vehicles and Featured Vehicles in the mobile menu', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await page.getByRole('button', { name: 'Open menu' }).click()
    const menu = page.getByRole('dialog', { name: 'Main menu' })

    await expect(
      menu.getByRole('link', { name: 'View Vehicles' }),
    ).toBeVisible()
    await expect(
      menu.getByRole('link', { name: 'Featured Vehicles' }),
    ).toBeVisible()

    await menu.getByRole('link', { name: 'View Vehicles' }).click()

    await expect(page).toHaveURL('/vehicles-for-sale')
    await expect(menu).not.toBeVisible()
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
