import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const BASE = process.env.SITE_BASE ?? 'http://127.0.0.1:4321';
const COURSE = `${BASE}/courses/sbir-phase-iii/`;

test.describe('SBIR Phase III course release', () => {
	test('publishes the complete human learning surface', async ({ page }) => {
		await page.goto(COURSE, { waitUntil: 'networkidle' });

		await expect(page.getByRole('heading', { level: 1 })).toHaveText('SBIR Phase III: Qualify, Shape, and Close');
		await expect(page.getByText('24:18', { exact: true })).toBeVisible();
		await expect(page.getByText('23 scenes', { exact: true })).toBeVisible();
		await expect(page.getByRole('button', { name: /Play chapter/ })).toHaveCount(5);
		await expect(page.getByText('Should we pursue, partner, acquire or novate, reshape, or stop?')).toBeVisible();
		await expect(page.getByText('Sole-source eligible does not mean automatic award.')).toBeVisible();
		await expect(page.getByRole('heading', { name: 'Take the Operating Tools Into a Live Opportunity' })).toBeVisible();
		await expect(page.getByRole('link', { name: 'Download PDF →' })).toHaveAttribute(
			'href',
			'/files/courses/sbir-phase-iii/conversion-playbook.pdf',
		);
		await expect(page.getByRole('link', { name: 'Download CSV →' })).toHaveCount(2);
		await expect(page.locator('video#course-video source[type="video/mp4"]')).toHaveAttribute(
			'src',
			'/media/courses/sbir-phase-iii/course.mp4',
		);
		await expect(page.locator('video#course-video track[kind="captions"]')).toHaveAttribute(
			'src',
			'/media/courses/sbir-phase-iii/course.vtt',
		);
	});

	test('publishes machine-readable course, transcript, captions, and sources', async ({ request }) => {
		for (const path of [
			'/courses/sbir-phase-iii/agent.json',
			'/files/courses/sbir-phase-iii/transcript.json',
			'/files/courses/sbir-phase-iii/transcript.md',
			'/files/courses/sbir-phase-iii/transcript.txt',
			'/files/courses/sbir-phase-iii/source-notes.md',
			'/files/courses/sbir-phase-iii/conversion-playbook.pdf',
			'/files/courses/sbir-phase-iii/candidate-register.csv',
			'/files/courses/sbir-phase-iii/lineage-crosswalk.csv',
			'/media/courses/sbir-phase-iii/course.vtt',
		]) {
			const response = await request.get(`${BASE}${path}`);
			expect(response.ok(), path).toBeTruthy();
		}

		const transcript = await (await request.get(`${BASE}/files/courses/sbir-phase-iii/transcript.json`)).json();
		const agent = await (await request.get(`${BASE}/courses/sbir-phase-iii/agent.json`)).json();
		expect(transcript.slug).toBe('sbir-phase-iii');
		expect(transcript.chapters).toHaveLength(5);
		expect(transcript.scenes).toHaveLength(23);
		expect(transcript.full_text).toContain('The most dangerous shorthand is automatic sole source');
		expect(transcript.full_text).toContain('Sell the mission path, not the shortcut');
		expect(transcript.full_text).toContain('Give the contracting team a decision-ready package');
		expect(agent.course.resources.work_products).toHaveLength(3);

		const video = await request.head(`${BASE}/media/courses/sbir-phase-iii/course.mp4`);
		expect(video.ok()).toBeTruthy();
		expect(video.headers()['content-type']).toContain('video/mp4');
		expect(Number(video.headers()['content-length'])).toBeGreaterThan(20_000_000);
	});

	test('meets critical accessibility and mobile containment contracts', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(COURSE, { waitUntil: 'networkidle' });

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
		);
		expect(overflow).toBeLessThanOrEqual(1);

		const accessibility = await new AxeBuilder({ page }).analyze();
		expect(accessibility.violations.filter((violation) => violation.impact === 'critical')).toEqual([]);
	});
});
