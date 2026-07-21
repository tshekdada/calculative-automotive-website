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
    // The header's <nav aria-label="Main"> is `hidden lg:block` — force a
    // desktop viewport so this test is deterministic under the
    // mobile-chrome project too (mobile reachability is covered by the
    // mobile-menu test below).
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')

    await page
      .getByRole('navigation', { name: 'Main' })
      .getByRole('link', { name: 'Request a Vehicle' })
      .click()

    await expect(page).toHaveURL('/request-a-vehicle')
  })

  test('is reachable from the mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/')

    await page.getByRole('button', { name: 'Open menu' }).click()
    const menu = page.getByRole('dialog', { name: 'Main menu' })

    await menu.getByRole('link', { name: 'Request a Vehicle' }).click()

    await expect(page).toHaveURL('/request-a-vehicle')
    await expect(menu).not.toBeVisible()
  })
})
