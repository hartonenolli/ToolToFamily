import { test, expect } from '@playwright/test'

test('application opens and Calendar button works', async ({ page }) => {
  // Open application
  await page.goto('/')

  // Check that application loads
  await expect(page.locator('body')).toBeVisible()

  // Find Calendar button
  const calendarButton = page.getByRole('button', {
    name: 'Calendar',
  })

  // Check that button is visible
  await expect(calendarButton).toBeVisible()

  // Click Calendar button
  await calendarButton.click()
})
