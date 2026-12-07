import { test, expect } from '@playwright/test';

const BASE = process.env.SITE_BASE ?? 'http://127.0.0.1:4321';

test.describe('Proposals 101 course', () => {
	test('publishes the AdamBoas.com curriculum and planned course sequence', async ({ page }) => {
		await page.goto(`${BASE}/courses/`, { waitUntil: 'networkidle' });

		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Learn the Work Behind the Win');
		await expect(
			page.getByRole('heading', { name: 'A pipeline records motion. A learning system improves the next decision.' }),
		).toBeVisible();
		await expect(page.getByText('Capture 201: Build the Position Before the RFP')).toBeVisible();
		await expect(page.getByText('Evaluator Writing Lab')).toBeVisible();
		await expect(page.getByText('Reviews That Repair the Artifact')).toBeVisible();
		await expect(page.getByText('The Defense Growth Learning System')).toBeVisible();
	});

	test('publishes accessible media, chapters, and field tools', async ({ page }) => {
		await page.goto(`${BASE}/courses/proposals-101/`, { waitUntil: 'networkidle' });

		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proposals 101: Competitive Edition');
		await expect(page.locator('video#proposals-course-video')).toHaveAttribute(
			'poster',
			/media\/courses\/proposals-101\/proposals-101-poster\.png$/,
		);
		await expect(page.locator('video track[kind="captions"]')).toHaveAttribute(
			'src',
			/media\/courses\/proposals-101\/proposals-101-competitive\.vtt$/,
		);
		await expect(page.getByRole('button', { name: /Play chapter/ })).toHaveCount(5);
		await expect(page.getByRole('link', { name: 'Download workbook PDF' })).toHaveAttribute(
			'href',
			/files\/courses\/proposals-101\/Proposals-101-Competitive-Job-Aids\.pdf$/,
		);
		await expect(page.getByText('No executive narrative without operational truth.')).toBeVisible();
		await expect(page.getByText('Capture is the discipline of making the strongest true claim.')).toBeVisible();
		await expect(
			page.getByText('A good review changes the artifact. A good pursuit changes the next pursuit.'),
		).toBeVisible();
		await expect(page.getByRole('heading', { name: 'The next three builds' })).toBeVisible();
	});

	test('chapter controls seek the embedded course', async ({ page }) => {
		await page.goto(`${BASE}/courses/proposals-101/`, { waitUntil: 'domcontentloaded' });
		const video = page.locator('video#proposals-course-video');
		await video.evaluate((element: HTMLVideoElement) => {
			element.play = () => Promise.resolve();
			element.scrollIntoView = () => {};
		});
		await page.getByRole('button', { name: /Play chapter 3:/ }).click();
		await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime)).toBe(545);
	});
});
