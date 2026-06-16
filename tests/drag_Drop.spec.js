import {test,expect} from '@playwright/test'

test('Drag and Drop',async({browser})=>{

    const context = await browser.newContext()
    const page = await context.newPage()


    await page.goto('https://www.globalsqa.com/demo-site/draganddrop/')
    const frame = page.frameLocator('(//iframe[@class="demo-frame"])[1]')
    const drag = frame.locator('(//ul[@id="gallery"]/li)[1]/img')
    const drop = frame.locator('[id="trash"]')
    await drag.dragTo(drop)
})