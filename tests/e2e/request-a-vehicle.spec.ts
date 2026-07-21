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

  test('is reachable from the primary navigation', async ({ page }) => {
    await page.goto('/')

    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'Request a Vehicle' })
      .click()

    await expect(page).toHaveURL('/request-a-vehicle')
  })
})
