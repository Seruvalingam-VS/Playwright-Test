import {test,expect} from '@playwright/test'

test("Asseration",async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    const userName = page.locator('[name="username"]')
    await expect(userName).toBeVisible()
    await userName.fill('Admin')
    await expect (userName).toHaveValue('Admin')
    await page.fill('[type="password"]','admin123')
    await page.click('[type="submit"]')

    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
    await expect(page).toHaveTitle('OrangeHRM')

})