import {test,expect} from "@playwright/test"

test('Orange HRM',async({page})=>{
    let url ='https://parabank.parasoft.com/parabank/openaccount.htm'
    await page.goto('https://parabank.parasoft.com/parabank/index.htm')
    await page.locator('//input[@name="username"]').fill('PlaywrightTest')
    await page.locator('//input[@type="password"]').fill('PlaywrightTest@123')
    await page.locator('//input[@type="submit"]').click()
    await page.click("//a[contains(text(),'Open New Account')]")
    await expect(page).toHaveURL(url)
    await page.locator('//select[@id="type"]').selectOption('SAVINGS')
    await page.locator('//input[@type="button"]').click()
    await expect(page.locator('(//div[@id="openAccountResult"]//p)[1]')).toContainText('Congratulations')

})