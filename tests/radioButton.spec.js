import {test,expect} from '@playwright/test'

test('Radio Button',async({page})=>{
    await page.goto('https://qa-automation-practice.netlify.app/radiobuttons.html')
    const button3 = page.getByLabel('Radio button 3')
    await expect(button3).toBeChecked()
    const button2 = page.locator('[id="radio-button2"]')
    await button2.check()
    await expect(button2).toBeChecked()
})