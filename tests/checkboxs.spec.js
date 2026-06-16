import {test,expect} from '@playwright/test'

test('Check boxs',async({page})=>{

    await page.goto('https://proleed.academy/exercises/selenium/automation-practice-form-with-radio-button-check-boxes-and-drop-down.php')
    await page.locator('[id="prefix"]').selectOption('Mr.')
    await page.getByPlaceholder('First Name').fill('Jhon')
    await page.getByPlaceholder('Last Name').fill('Jhon')
    await page.fill('[name="fathername"]','Jhon')
    await page.fill('[name="mothername"]','Jhon')
    await page.locator('[id="current"]').check()
    const passport= page.locator('[id="passport"]')
    await passport.check()
    await expect(passport).toBeChecked()
    await passport.uncheck()
    await expect(passport).not.toBeChecked()

    const locators =[
        '[id="passport"]',
        '[id="studentid"]',
        '[id="votercard"]'
    ]

    for (const locator of locators) {
    const element = page.locator(locator)
    await element.check()
    await expect(element).toBeChecked()
}
}) 