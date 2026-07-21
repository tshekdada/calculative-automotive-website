import { expect, test } from '@playwright/test'

test.describe('Request a Vehicle page', () => {
  test('serves the page with a stubbed request form', async ({ page }) => {
    await page.goto('/request-a-vehicle')

    // The heading falls back to a literal nav-label string only when
    // `requestHeading` is unset in Sanity; assert structurally (an h1
    // exists) rather than on exact text, since live CMS content can supply
    // any string (see the analogous fix applied to Task 9's e2e spec).
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByLabel('Make')).toBeVisible()
    await expect(page.getByLabel('Budget (GBP)')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Send Request' }),
    ).toBeDisabled()
  })

  test('is hidden from the primary navigation', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    await expect(
      page
        .getByRole('navigation', { name: 'Main' })
        .getByRole('link', { name: 'Request a Vehicle' }),
    ).toHaveCount(0)
  })

  test('is hidden from the mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await page.getByRole('button', { name: 'Open menu' }).click()
    const menu = page.getByRole('dialog', { name: 'Main menu' })

    await expect(
      menu.getByRole('link', { name: 'Request a Vehicle' }),
    ).toHaveCount(0)
  })
})
