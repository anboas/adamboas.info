import { test, expect } from '@playwright/test';

const BASE = process.env.SITE_BASE ?? 'http://127.0.0.1:4321';

test.describe('Proposals 101 course', () => {
	test('publishes accessible media, chapters, worked examples, and source notes', async ({ page }) => {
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
		await expect(page.getByText('Work the Examples, Not the Template')).toBeVisible();
		await expect(page.getByText('Evidence-backed PWin change')).toBeVisible();
		await expect(page.getByRole('link', { name: 'Grounding and source notes' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Download workbook PDF' })).toHaveCount(0);
		await expect(page.getByText('No executive narrative without operational truth.')).toBeVisible();
		await expect(page.getByText('Capture is the discipline of making the strongest true claim.')).toBeVisible();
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
