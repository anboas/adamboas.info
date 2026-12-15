import { test, expect } from '@playwright/test';

const BASE = process.env.SITE_BASE ?? 'http://127.0.0.1:4321';

test.describe('Defense growth course catalog', () => {
	test('shows the concise complete defense growth catalog', async ({ page }) => {
		await page.goto(`${BASE}/courses/`, { waitUntil: 'networkidle' });

		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Courses');
		await expect(page.getByText('Capture 101: Qualify & Position')).toBeVisible();
		await expect(page.getByText('Capture 201: Lead the Pursuit')).toBeVisible();
		await expect(page.getByText('Proposals 101: Competitive Edition')).toBeVisible();
		await expect(page.getByText('Proposals 201: Write, Review & Recover')).toBeVisible();
		await expect(page.getByText('Growth Strategy: Choose Where to Place the Bet', { exact: true })).toBeVisible();
		await expect(page.getByText('Execute the Growth Plan', { exact: true })).toBeVisible();
		await expect(
			page.getByText('Discovery & Account Campaigns: Turn Access Into Evidence', { exact: true }),
		).toBeVisible();
		await expect(
			page.getByText('Solution Shaping & Adoption: Build the Path to Mission Use', { exact: true }),
		).toBeVisible();
		await expect(page.getByText('Run the Growth System')).toBeVisible();
		await expect(page.getByText('Governed Agentic Systems 101: Authority, Evidence & Acceptance')).toBeVisible();
		await expect(page.getByText('SBIR Phase III: Qualify, Shape, and Close')).toBeVisible();
		await expect(page.getByRole('heading', { name: 'The rest of the growth system' })).toHaveCount(0);
		await expect(page.getByText('Field School')).toHaveCount(0);
		for (const slug of [
			'capture-101',
			'capture-201',
			'proposals-101',
			'proposals-201',
			'growth-strategy',
			'execute-growth-plan',
			'discovery-account-campaigns',
			'solution-shaping-adoption',
			'run-growth-system',
			'governed-agentic-systems-101',
			'sbir-phase-iii',
		]) {
			await expect(page.locator(`a[href$="/courses/${slug}/"]`)).toHaveCount(1);
		}
		await expect(page.getByRole('link', { name: 'Course manifest · JSON' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Agent guide · JSON' })).toBeVisible();
	});

	test('keeps methodology off the catalog page', async ({ page }) => {
		await page.goto(`${BASE}/courses/`, { waitUntil: 'domcontentloaded' });

		await expect(page.getByText('How the catalog works')).toHaveCount(0);
		await expect(page.getByText('Course standard')).toHaveCount(0);
		await expect(page.getByText('Learner decision')).toHaveCount(0);
		await expect(page.getByText('Work product')).toHaveCount(0);
		await expect(page.getByText('AdamBoas.com point of view')).toHaveCount(0);
	});
});
