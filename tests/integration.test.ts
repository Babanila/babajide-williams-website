import { expect, test } from '@playwright/test';

test('clicking a project card opens and closes the modal', async ({ page }) => {
	await page.goto('/');

	// A project card should be visible on the page
	const firstCard = page.locator('.project-card').first();
	await expect(firstCard).toBeVisible();

	// Click the preview button to open the modal
	const previewButton = firstCard.locator('.preview-button');
	await previewButton.click();

	// The modal should appear with the project title
	await expect(page.locator('.modal-card')).toBeVisible();

	// Click the close button to dismiss the modal
	const closeButton = page.locator('.modal-close-btn');
	await closeButton.click();

	// The modal should no longer be visible
	await expect(page.locator('.modal-card')).not.toBeVisible();
});

test('contact form submit button enters sending state when submitted', async ({ page }) => {
	await page.goto('/');

	// Scroll to the contact section
	await page.locator('#contact').scrollIntoViewIfNeeded();

	// Fill out the form
	await page.locator('input[name="name"]').fill('Test User');
	await page.locator('input[name="email"]').fill('test@example.com');
	await page.locator('textarea[name="message"]').fill('Hello, this is a test message.');

	// Submit the form
	const submitButton = page.locator('button[type="submit"]');
	await submitButton.click();

	// The button should enter the "sending" state (disabled)
	await expect(submitButton).toBeDisabled();
});
