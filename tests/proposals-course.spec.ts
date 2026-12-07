import { test, expect } from '@playwright/test';

const BASE = process.env.SITE_BASE ?? 'http://127.0.0.1:4321';

test.describe('Standard course detail', () => {
	test('publishes accessible media, chapters, examples, transcripts, and source notes', async ({ page }) => {
		await page.goto(`${BASE}/courses/proposals-101/`, { waitUntil: 'networkidle' });

		await expect(page.getByRole('heading', { level: 1 })).toHaveText('Proposals 101: Competitive Edition');
		await expect(page.locator('video#course-video')).toHaveAttribute(
			'poster',
			/media\/courses\/proposals-101\/proposals-101-poster\.png$/,
		);
		await expect(page.locator('video track[kind="captions"]')).toHaveAttribute(
			'src',
			/media\/courses\/proposals-101\/proposals-101-competitive\.vtt$/,
		);
		await expect(page.getByRole('button', { name: /Play chapter/ })).toHaveCount(5);
		await expect(page.getByText('Stories With Explicit Boundaries')).toBeVisible();
		await expect(page.getByText('Expanded public composite', { exact: true })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Transcript · TXT' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Transcript · Markdown' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Transcript · JSON' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Course · agent.json' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Read source notes →' })).toBeVisible();
		await expect(page.getByText('Download workbook PDF')).toHaveCount(0);
		await expect(page.getByText('Capture should make the strongest true claim.')).toBeVisible();
	});

	test('chapter controls seek the embedded course', async ({ page }) => {
		await page.goto(`${BASE}/courses/proposals-101/`, { waitUntil: 'domcontentloaded' });
		const video = page.locator('video#course-video');
		await video.evaluate((element: HTMLVideoElement) => {
			element.play = () => Promise.resolve();
			element.scrollIntoView = () => {};
		});
		await page.getByRole('button', { name: /Play chapter 3:/ }).click();
		await expect.poll(() => video.evaluate((element: HTMLVideoElement) => element.currentTime)).toBe(545);
	});
});
