import {test,expect} from '@playwright/test'

test('Intercept concept',async({page})=>{
    await page.route('**/v1/fruits', async route =>{
        await route.fulfill({
            status :200,
            contentType : 'application/json',
            body : JSON.stringify([
                 {
                   id: 12,
                   name: 'cypress'
                 },
                 {
                   id: 13,
                   name: 'playwright'
                 }
            ])

        })
    })
    await page.goto('https://demo.playwright.dev/api-mocking/')

    await page.waitForTimeout(100000)
})


test.only('Intercept using fetch', async ({ page }) => {

  await page.route('**/v1/fruits', async route => {

    // Call the real API
    const response = await route.fetch();

    // Get real response body
    const fruits = await response.json();

    console.log('Actual Response:', fruits);

    // Modify response
    fruits.push({
      id: 12,
      name: 'playwright'
    });

     const response = await route.fetch();

//   await route.fulfill({
//   response,
//   body: JSON.stringify(myData)
//     // Return modified response
    await route.fulfill({
      response,
      body: JSON.stringify(fruits)
    });

  });

  await page.goto('https://demo.playwright.dev/api-mocking/');
  await page.waitForTimeout(100000)
});

// await page.route('**/api/users', async route => {

//   const response = await route.fetch();
//   const users = await response.json();

//   // Modify only the 5th record
//   users[4].name = 'Seru';

//   await route.fulfill({
//     response,
//     body: JSON.stringify(users)
//   });
// });