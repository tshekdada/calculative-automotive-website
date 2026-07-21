import { expect, test } from '@playwright/test'

test.describe('FAQs page', () => {
  test('serves the FAQs page', async ({ page }) => {
    await page.goto('/faqs')

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Frequently Asked Questions',
      }),
    ).toBeVisible()
  })

  test('shows a closing CTA linking to Contact Us', async ({ page }) => {
    await page.goto('/faqs')

    await expect(
      page
        .getByRole('main')
        .getByRole('link', { name: 'Contact Us', exact: true }),
    ).toHaveAttribute('href', '/contact-us')
  })
})
