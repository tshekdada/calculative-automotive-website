import { expect, test } from '@playwright/test'

test.describe('application shell', () => {
  test('serves the placeholder homepage', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', { level: 1, name: 'Calculative Automotive' }),
    ).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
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
