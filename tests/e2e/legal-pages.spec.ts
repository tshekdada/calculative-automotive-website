import { expect, test } from '@playwright/test'

const legalRoutes = [
  ['privacy-policy', 'Privacy Policy'],
  ['cookie-policy', 'Cookie Policy'],
  ['terms-and-conditions', 'Terms & Conditions'],
] as const

test.describe('legal pages', () => {
  for (const [slug, title] of legalRoutes) {
    test(`serves /${slug}`, async ({ page }) => {
      await page.goto(`/${slug}`)

      await expect(
        page.getByRole('heading', { level: 1, name: title }),
      ).toBeVisible()
    })
  }

  test('404s for an unlisted slug', async ({ page }) => {
    const response = await page.goto('/not-a-real-legal-page')

    expect(response?.status()).toBe(404)
  })
})
