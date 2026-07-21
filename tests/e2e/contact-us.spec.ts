import { expect, test } from '@playwright/test'

test.describe('Contact Us page', () => {
  test('serves the page with a stubbed enquiry form', async ({ page }) => {
    await page.goto('/contact-us')

    await expect(
      page.getByRole('heading', { level: 1, name: 'Contact Us' }),
    ).toBeVisible()
    await expect(page.getByLabel('Full name')).toBeVisible()
    await expect(page.getByLabel('Email')).toBeVisible()
    await expect(page.getByLabel('Subject')).toBeVisible()
    await expect(page.getByLabel('Message')).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Send Message' }),
    ).toBeDisabled()
  })
})
