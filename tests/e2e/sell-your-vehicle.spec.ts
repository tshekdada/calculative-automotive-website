import { expect, test } from '@playwright/test'

test.describe('Sell Your Vehicle page', () => {
  test('serves the page with a stubbed sell form', async ({ page }) => {
    await page.goto('/sell-your-vehicle')

    // The heading falls back to a literal nav-label string only when
    // `sellHeading` is unset in Sanity; assert structurally (an h1 exists)
    // rather than on exact text, since live CMS content can supply any string.
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByLabel('Make')).toBeVisible()
    await expect(page.getByLabel('Model')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Get a Price For Your Vehicle' }),
    ).toBeDisabled()
  })
})
