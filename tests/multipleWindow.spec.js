import { test, expect } from '@playwright/test'

// Test 1: Open a new tab from a button click
test('Open Multiple Tabs and Verify URL', async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://vinothqaacademy.com/multiple-windows/')

    // Wait for new tab and click button simultaneously
    const [newTab] = await Promise.all([
        context.waitForEvent('page'),
        page.click('[name="145newbrowsertab234"]')
    ])
    await newTab.waitForLoadState()

    // Verify the new tab URL
    await expect(newTab).toHaveURL('https://vinothqaacademy.com/webtable/')

    // Switch to new tab and verify content
    await newTab.bringToFront()
    const pageTitle = await newTab.title()
    console.log('New Tab Title:', pageTitle)

    // Close the context
    await context.close()
})

// Test 2: Open a new window and switch between windows
test('Open Multiple Windows and Switch Between Them', async ({ browser }) => {
    const context = await browser.newContext()
    const parentPage = await context.newPage()

    await parentPage.goto('https://vinothqaacademy.com/multiple-windows/')

    // Click button to open new window
    const [childPage] = await Promise.all([
        context.waitForEvent('page'),
        parentPage.click('[name="newbrowserwindow123"]')
    ])
    await childPage.waitForLoadState()

    // Verify child window URL
    await expect(childPage).toHaveURL('https://vinothqaacademy.com/webtable/')

    // Switch back to parent window
    await parentPage.bringToFront()
    await expect(parentPage).toHaveURL('https://vinothqaacademy.com/multiple-windows/')

    // Switch to child window again
    await childPage.bringToFront()
    const childPageContent = await childPage.locator('body').textContent()
    console.log('Child Page Content Length:', childPageContent.length)

    await context.close()
})

// Test 3: Open Multiple Windows and Extract Data from Each
test('Extract Data from Multiple Windows', async ({ browser }) => {
    const context = await browser.newContext()
    const parentPage = await context.newPage()

    await parentPage.goto('https://vinothqaacademy.com/multiple-windows/')

    // Get parent page title
    const parentTitle = await parentPage.title()
    console.log('Parent Page Title:', parentTitle)

    // Open first new window
    const [childPage1] = await Promise.all([
        context.waitForEvent('page'),
        parentPage.click('[name="newbrowserwindow123"]')
    ])
    await childPage1.waitForLoadState()

    const childTitle1 = await childPage1.title()
    console.log('Child Page 1 Title:', childTitle1)

    // Open second new window from parent page
    const [childPage2] = await Promise.all([
        context.waitForEvent('page'),
        parentPage.click('[name="145newbrowsertab234"]')
    ])
    await childPage2.waitForLoadState()

    const childTitle2 = await childPage2.title()
    console.log('Child Page 2 Title:', childTitle2)

    // Verify all pages are in the same context
    const allPages = context.pages()
    console.log('Total Pages in Context:', allPages.length)
    expect(allPages.length).toBe(3)

    await context.close()
})

// Test 4: Interact with Multiple Windows
test('Interact with Multiple Windows Sequentially', async ({ browser }) => {
    const context = await browser.newContext()
    const page1 = await context.newPage()

    await page1.goto('https://vinothqaacademy.com/multiple-windows/')

    // Open multiple pages
    const [page2] = await Promise.all([
        context.waitForEvent('page'),
        page1.click('[name="newbrowserwindow123"]')
    ])
    await page2.waitForLoadState()

    const [page3] = await Promise.all([
        context.waitForEvent('page'),
        page1.click('[name="145newbrowsertab234"]')
    ])
    await page3.waitForLoadState()

    // Verify URLs of all pages
    await expect(page1).toHaveURL('https://vinothqaacademy.com/multiple-windows/')
    await expect(page2).toHaveURL('https://vinothqaacademy.com/webtable/')
    await expect(page3).toHaveURL('https://vinothqaacademy.com/webtable/')

    // Perform actions on page2
    await page2.bringToFront()
    const page2Body = await page2.locator('body').isVisible()
    expect(page2Body).toBeTruthy()

    // Perform actions on page3
    await page3.bringToFront()
    const page3Body = await page3.locator('body').isVisible()
    expect(page3Body).toBeTruthy()

    // Return to page1
    await page1.bringToFront()
    await expect(page1).toHaveURL('https://vinothqaacademy.com/multiple-windows/')

    await context.close()
})

// Test 5: Close Individual Windows
test('Close Individual Windows', async ({ browser }) => {
    const context = await browser.newContext()
    const page1 = await context.newPage()

    await page1.goto('https://vinothqaacademy.com/multiple-windows/')

    // Open new window
    const [page2] = await Promise.all([
        context.waitForEvent('page'),
        page1.click('[name="newbrowserwindow123"]')
    ])
    await page2.waitForLoadState()

    // Verify 2 pages exist
    expect(context.pages().length).toBe(2)

    // Close page2
    await page2.close()

    // Verify only page1 remains
    expect(context.pages().length).toBe(1)

    // Verify page1 is still functional
    await expect(page1).toHaveURL('https://vinothqaacademy.com/multiple-windows/')

    await context.close()
})

// Test 6: Wait for Multiple Windows with Timeout
test('Wait for New Window with Timeout', async ({ browser }) => {
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto('https://vinothqaacademy.com/multiple-windows/')

    // Open new window with timeout
    const [newPage] = await Promise.all([
        context.waitForEvent('page', { timeout: 10000 }),
        page.click('[name="newbrowserwindow123"]')
    ])
    await newPage.waitForLoadState()

    await expect(newPage).toHaveURL('https://vinothqaacademy.com/webtable/')

    await context.close()
})

// Test 7: Get All Pages in Context
test('Get All Pages in Browser Context', async ({ browser }) => {
    const context = await browser.newContext()
    const page1 = await context.newPage()

    await page1.goto('https://vinothqaacademy.com/multiple-windows/')

    // Open 2 more pages
    const [page2] = await Promise.all([
        context.waitForEvent('page'),
        page1.click('[name="newbrowserwindow123"]')
    ])
    await page2.waitForLoadState()

    const [page3] = await Promise.all([
        context.waitForEvent('page'),
        page1.click('[name="145newbrowsertab234"]')
    ])
    await page3.waitForLoadState()

    // Get all pages
    const allPages = context.pages()
    console.log('All Pages:', allPages.length)

    // Iterate through all pages and verify
    for (let i = 0; i < allPages.length; i++) {
        const url = allPages[i].url()
        console.log(`Page ${i + 1} URL:`, url)
    }

    expect(allPages.length).toBe(3)

    await context.close()
})