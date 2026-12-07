import { test, expect } from '@playwright/test';

const BASE = process.env.SITE_BASE ?? 'http://127.0.0.1:4321';

test.describe('Defense growth course catalog', () => {
	test('shows the standardized catalog and course states', async ({ page }) => {
		await page.goto(`${BASE}/courses/`, { waitUntil: 'networkidle' });

		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Defense Growth Courses');
		await expect(page.getByText('Function → course → lesson → usable work')).toBeVisible();
		await expect(page.getByText('Capture 101: Qualify & Position')).toBeVisible();
		await expect(page.getByText('Capture 201: Lead the Pursuit')).toBeVisible();
		await expect(page.getByText('Proposals 101: Competitive Edition')).toBeVisible();
		await expect(page.getByText('Proposals 201: Write, Review & Recover')).toBeVisible();
		await expect(page.getByText('Growth Strategy: Choose Where to Place the Bet', { exact: true })).toBeVisible();
		await expect(page.getByText('Run the Growth System')).toBeVisible();
		await expect(page.getByText('In development', { exact: true })).toHaveCount(0);
		await expect(page.getByText('Available now', { exact: true })).toHaveCount(5);
		await expect(page.getByText('Planned', { exact: true })).toHaveCount(4);
		await expect(page.getByText('Field School')).toHaveCount(0);
		for (const slug of ['capture-101', 'capture-201', 'proposals-101', 'proposals-201', 'growth-strategy']) {
			await expect(page.locator(`a[href$="/courses/${slug}/"]`)).toHaveCount(1);
		}
		await expect(page.getByRole('link', { name: 'Course manifest · JSON' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Agent ingestion guide · JSON' })).toBeVisible();
	});

	test('explains the artifact and evidence standard', async ({ page }) => {
		await page.goto(`${BASE}/courses/`, { waitUntil: 'domcontentloaded' });

		await expect(page.getByText('Use examples inside the lesson instead of decorative workbooks.')).toBeVisible();
		await expect(
			page.getByText('Release reusable tools as functional Excel workbooks when the work benefits from them.'),
		).toBeVisible();
		await expect(
			page.getByText('A claim is only as strong as the relevance and limits of its evidence.'),
		).toBeVisible();
	});
});
