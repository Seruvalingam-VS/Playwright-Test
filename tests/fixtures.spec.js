import {test,expect} from '@playwright/test'

test('Fixture concepts',async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('')
})