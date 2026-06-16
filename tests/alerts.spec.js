import {test,expect} from '@playwright/test'

test('alerts', async({page})=>{

    await page.goto('https://letcode.in/alert')

    page.on('dialog', async dialog=>{
      if(dialog.message().includes('Hey! Welcome to LetCode')){
         await dialog.accept()
        }
      })
    await page.locator('[id="accept"]').click()
})

test('confirm alert', async({page})=>{

    await page.goto('https://letcode.in/alert')       
   
    page.on('dialog',async dialog =>{
      if(dialog.message().includes('Are you happy with LetCode?')){
         await dialog.accept()
      }
    })
    await page.click('[id="confirm"]')
})
