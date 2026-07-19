import { expect, test } from '@playwright/test'

test.describe('vehicle catalogue', () => {
  test('searches, filters, clears, and opens a vehicle', async ({ page }) => {
    await page.goto('/used-trucks-for-sale')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Used Trucks For Sale',
    )
    await expect(
      page.getByText('2017 MAN TGX 26.480 6x2 Tractor Unit'),
    ).toHaveCount(0)

    await page.getByLabel('Search stock').fill('Volvo')
    await page.getByRole('button', { name: 'Apply filters' }).click()
    await expect(page).toHaveURL(/search=Volvo/)
    await expect(
      page.getByText('2021 Volvo FH 500 6x2 Tractor Unit'),
    ).toBeVisible()

    await page.getByRole('link', { name: 'Clear filters' }).first().click()
    await expect(page).toHaveURL('/used-trucks-for-sale')

    await page.getByRole('checkbox', { name: /DAF/ }).check()
    await page.getByRole('button', { name: 'Apply filters' }).click()
    await expect(page).toHaveURL(/make=daf/)
    await expect(
      page.getByText('2018 DAF CF 450 4x2 Rigid Truck'),
    ).toBeVisible()

    await page.getByRole('link', { name: /2018 DAF CF 450/ }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'DAF CF 450',
    )
    await expect(page.getByText('Images coming soon')).toBeVisible()
    await page.getByRole('link', { name: 'Back to inventory' }).click()
    await expect(page).toHaveURL('/used-trucks-for-sale')
  })

  test('supports keyboard access to filters', async ({ page }) => {
    await page.goto('/used-trucks-for-sale')
    await page.getByLabel('Search stock').focus()
    await page.keyboard.type('Scania')
    await page.keyboard.press('Tab')
    await expect(
      page.getByRole('group', { name: 'Make' }).getByRole('checkbox').first(),
    ).toBeFocused()
  })

  test('renders sold and reserved status-specific actions', async ({
    page,
  }) => {
    await page.goto('/used-trucks-for-sale/man-tgx-tractor-unit-3005')
    await expect(page.getByText('Sold', { exact: true }).first()).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Find a Similar Vehicle' }),
    ).toBeVisible()

    await page.goto(
      '/used-trucks-for-sale/mercedes-benz-arocs-rigid-truck-3004',
    )
    await expect(
      page.getByText('Reserved', { exact: true }).first(),
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Contact Us About Similar Vehicles' }),
    ).toBeVisible()
  })

  test('returns the vehicle not-found state', async ({ page }) => {
    await page.goto('/used-trucks-for-sale/not-a-real-truck')
    await expect(
      page.getByRole('heading', { name: 'This truck is no longer listed' }),
    ).toBeVisible()
  })
})
