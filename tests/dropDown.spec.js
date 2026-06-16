import {test,expect} from '@playwright/test'

test("Drop Down",async({page})=>{

   await page.goto('https://letcode.in/test')
   await page.getByRole('link', { name: 'Drop-Down' }).click()
   const select = await page.locator('[id="fruits"]')
   await select.selectOption('Orange')

   const selectProgram = await page.locator('[id="lang"]')
   await selectProgram.selectOption('js')

   const superHeroes = await page.locator('[id="superheros"]')
    await superHeroes.selectOption('am')


})

test('Suggestion Drop down', async({page})=>{
    await page.goto('https://www.amazon.in/')
    const searchBox = await page.locator('#twotabsearchtextbox')
    await searchBox.fill('iphone')
    const suggestionList = await page.locator('.s-suggestion-container')
    await suggestionList.filter({hasText: 'iphone 17 Pro'}).nth(0).click()
})