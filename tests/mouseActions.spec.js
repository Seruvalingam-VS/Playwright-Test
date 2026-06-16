import { test, expect } from '@playwright/test'

// ==================== Author ====================
// Author: Seruvalingam

// ==================== Test Configuration ====================
const BASE_URL = 'https://vinothqaacademy.com/mouse-event/'

// ==================== Selectors ====================
const SELECTORS = {
    doubleClickBtn: '[id="doubleBtn"]',
    doubleClickStatus: '[id="doubleStatus"]',
    rightClickBtn: '[id="rightBtn"]',
    rightClickStatus: '[id="rightStatus"]',
    dragItem: '[id="dragItem"]',
    dropZone: '[id="dropZone"]',
    dragStatus: '[id="dragStatus"]',
    tooltipTarget: '[id="tooltipTarget"]',
    tooltipStatus: '[id="tooltipStatus"]'
}

// ==================== Setup & Teardown ====================
test.beforeEach(async ({ page }) => {
    /**
     * Navigate to the mouse event testing page before each test
     */
    await page.goto(BASE_URL)
    await page.waitForLoadState('networkidle')
})

// ==================== Test Cases ====================

/**
 * Test 1: Double Click Functionality
 * Verifies that double-clicking an element triggers the correct event
 */
test('Verify double click event', async ({ page }) => {
    const doubleClickBtn = page.locator(SELECTORS.doubleClickBtn)
    const doubleClickStatus = page.locator(SELECTORS.doubleClickStatus)

    // Ensure button is visible and clickable before interaction
    await doubleClickBtn.waitFor({ state: 'visible', timeout: 5000 })

    // Perform double click action
    await doubleClickBtn.dblclick()

    // Verify the status message appears
    await doubleClickStatus.waitFor({ state: 'visible', timeout: 5000 })
    await expect(doubleClickStatus).toHaveText('Double Click Detected')
})

/**
 * Test 2: Right Click (Context Menu) Functionality
 * Verifies that right-clicking an element opens the context menu
 */
test('Verify right click (context menu) event', async ({ page }) => {
    const rightClickBtn = page.locator(SELECTORS.rightClickBtn)
    const rightClickStatus = page.locator(SELECTORS.rightClickStatus)

    // Ensure button is visible and clickable
    await rightClickBtn.waitFor({ state: 'visible', timeout: 5000 })

    // Perform right click action
    await rightClickBtn.click({ button: 'right' })

    // Verify the context menu status message
    await rightClickStatus.waitFor({ state: 'visible', timeout: 5000 })
    await expect(rightClickStatus).toHaveText('Menu opened')
})

/**
 * Test 3: Drag and Drop Functionality
 * Verifies that dragging an element and dropping it on a target zone works correctly
 */
test('Verify drag and drop action', async ({ page }) => {
    const dragItem = page.locator(SELECTORS.dragItem)
    const dropZone = page.locator(SELECTORS.dropZone)
    const dragStatus = page.locator(SELECTORS.dragStatus)

    // Ensure elements are visible before interaction
    await dragItem.waitFor({ state: 'visible', timeout: 5000 })
    await dropZone.waitFor({ state: 'visible', timeout: 5000 })

    // Perform drag and drop action
    await dragItem.dragTo(dropZone)

    // Verify the success message
    await dragStatus.waitFor({ state: 'visible', timeout: 5000 })
    await expect(dragStatus).toHaveText('Dropped Successfully')
})

/**
 * Test 4: Hover/Tooltip Functionality
 * Verifies that hovering over an element displays the tooltip
 */
test('Verify hover and tooltip display', async ({ page }) => {
    const tooltipTarget = page.locator(SELECTORS.tooltipTarget)
    const tooltipStatus = page.locator(SELECTORS.tooltipStatus)

    // Ensure element is visible
    await tooltipTarget.waitFor({ state: 'visible', timeout: 5000 })

    // Perform hover action
    await tooltipTarget.hover()

    // Verify tooltip attribute exists
    await expect(tooltipTarget).toHaveAttribute('title', 'This is tooltip text')

    // Verify tooltip status message appears
    await tooltipStatus.waitFor({ state: 'visible', timeout: 5000 })
    await expect(tooltipStatus).toHaveText('Tooltip Visible')
})

/**
 * Test 5: Multiple Mouse Events in Sequence
 * Verifies that multiple mouse actions can be performed on the same page
 */
test('Verify multiple mouse events in sequence', async ({ page }) => {
    const doubleClickBtn = page.locator(SELECTORS.doubleClickBtn)
    const doubleClickStatus = page.locator(SELECTORS.doubleClickStatus)
    const rightClickBtn = page.locator(SELECTORS.rightClickBtn)
    const rightClickStatus = page.locator(SELECTORS.rightClickStatus)

    // Perform first action: double click
    await doubleClickBtn.waitFor({ state: 'visible' })
    await doubleClickBtn.dblclick()
    await expect(doubleClickStatus).toHaveText('Double Click Detected')

    // Perform second action: right click
    await rightClickBtn.waitFor({ state: 'visible' })
    await rightClickBtn.click({ button: 'right' })
    await expect(rightClickStatus).toHaveText('Menu opened')

    // Verify both events were detected
    expect(await doubleClickStatus.isVisible()).toBeTruthy()
    expect(await rightClickStatus.isVisible()).toBeTruthy()
})