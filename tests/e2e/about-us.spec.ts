import { expect, test } from '@playwright/test'

test.describe('About Us page', () => {
  test('serves the About Us page', async ({ page }) => {
    await page.goto('/about-us')

    await expect(
      page.getByRole('heading', { level: 1, name: 'About Us' }),
    ).toBeVisible()
  })

  test('offers CTAs to the catalogue and Contact Us', async ({ page }) => {
    await page.goto('/about-us')

    const main = page.getByRole('main')
    await expect(
      main.getByRole('link', { name: 'View Vehicles' }),
    ).toHaveAttribute('href', '/vehicles-for-sale')
    await expect(
      main.getByRole('link', { name: 'Contact Us' }),
    ).toHaveAttribute('href', '/contact-us')
  })
})
