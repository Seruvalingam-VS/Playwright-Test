import {test,expect} from '@playwright/test'

test("Checkboxes",async({page})=>{

    await page.goto('https://the-internet.herokuapp.com/checkboxes')
    const checkbox1 = await page.locator('(//form[@id="checkboxes"]/input)[1]')
    const checkbox2 = await page.locator('(//form[@id="checkboxes"]/input)[2]')
    await expect(checkbox2).toBeChecked()
    await expect(checkbox1).not.toBeChecked()
    await checkbox2.uncheck()
    await expect(checkbox2).not.toBeChecked()


   const checkboxes = [
    checkbox1, checkbox2 ]

    for(const checkbox of checkboxes){
        await checkbox.check()
        await expect(checkbox).toBeChecked()
    }
})


