import { test, expect } from '@playwright/test'

// ==================== Author ====================
// Author: Seruvalingam

// ==================== OrangeHRM Login Test ====================

test('OrangeHRM Demo Login and Dashboard Verification', async ({ page }) => {
    // Step 1: Open OrangeHRM demo site
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    // Step 2: Enter username
    await page.locator('input[name="username"]').fill('Admin')

    // Step 3: Enter password
    await page.locator('input[name="password"]').fill('admin123')

    // Step 4: Click login button
    await page.locator('button[type="submit"]').click()

    // Step 5: Verify dashboard text
    const dashboardHeader = page.locator('h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')
    await expect(dashboardHeader).toHaveText('Dashboard')

    // Optionally, you can also check for URL or other dashboard elements
    // await expect(page).toHaveURL(/dashboard/)
})
