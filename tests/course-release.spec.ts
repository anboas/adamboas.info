import { test, expect } from '@playwright/test';

const BASE = process.env.SITE_BASE ?? 'http://127.0.0.1:4321';
const released = [
	{ slug: 'capture-101', title: 'Capture 101: Qualify & Position', scenes: '14 scenes' },
	{ slug: 'capture-201', title: 'Capture 201: Lead the Pursuit', scenes: '21 scenes' },
	{ slug: 'proposals-101', title: 'Proposals 101: Competitive Edition', scenes: '33 scenes' },
	{ slug: 'proposals-201', title: 'Proposals 201: Write, Review & Recover', scenes: '22 scenes' },
	{ slug: 'growth-strategy', title: 'Growth Strategy: Choose Where to Place the Bet', scenes: '19 scenes' },
	{ slug: 'execute-growth-plan', title: 'Execute the Growth Plan', scenes: '19 scenes' },
	{
		slug: 'discovery-account-campaigns',
		title: 'Discovery & Account Campaigns: Turn Access Into Evidence',
		scenes: '19 scenes',
	},
	{
		slug: 'solution-shaping-adoption',
		title: 'Solution Shaping & Adoption: Build the Path to Mission Use',
		scenes: '19 scenes',
	},
	{ slug: 'run-growth-system', title: 'Run the Growth System', scenes: '19 scenes' },
	{
		slug: 'governed-agentic-systems-101',
		title: 'Governed Agentic Systems 101: Authority, Evidence & Acceptance',
		scenes: '27 scenes',
	},
	{
		slug: 'sbir-phase-iii',
		title: 'SBIR Phase III: Qualify, Shape, and Close',
		scenes: '23 scenes',
	},
];

test.describe('Agent-ready course release', () => {
	for (const course of released) {
		test(`${course.slug} exposes the standard human and machine surfaces`, async ({ page, request }) => {
			await page.goto(`${BASE}/courses/${course.slug}/`, { waitUntil: 'domcontentloaded' });
			await expect(page.getByRole('heading', { level: 1 })).toHaveText(course.title);
			await expect(page.locator('video#course-video')).toBeVisible();
			await expect(page.locator('video track[kind="captions"]')).toHaveCount(1);
			await expect(page.getByText(course.scenes, { exact: true })).toBeVisible();
			await expect(page.getByRole('button', { name: /Play chapter/ })).toHaveCount(5);
			await expect(page.getByText('Read, Index, or Reuse the Course')).toBeVisible();

			const agentResponse = await request.get(`${BASE}/courses/${course.slug}/agent.json`);
			expect(agentResponse.ok()).toBeTruthy();
			const agent = await agentResponse.json();
			expect(agent.course.slug).toBe(course.slug);
			expect(agent.course.resources.transcript_json).toContain(`/files/courses/${course.slug}/transcript.json`);

			const transcriptResponse = await request.get(`${BASE}/files/courses/${course.slug}/transcript.json`);
			expect(transcriptResponse.ok()).toBeTruthy();
			const transcript = await transcriptResponse.json();
			expect(transcript.slug).toBe(course.slug);
			expect(transcript.chapters).toHaveLength(5);
			expect(transcript.full_text.length).toBeGreaterThan(1000);
		});
	}

	test('course manifest and schemas describe the complete catalog', async ({ request }) => {
		const manifestResponse = await request.get(`${BASE}/courses/manifest.json`);
		expect(manifestResponse.ok()).toBeTruthy();
		const manifest = await manifestResponse.json();
		expect(manifest.count).toBe(11);
		expect(manifest.available_count).toBe(11);
		expect(
			manifest.courses.filter((course: { availability: string }) => course.availability === 'available'),
		).toHaveLength(11);

		for (const path of [
			'/courses/agent.json',
			'/schemas/course-manifest.schema.json',
			'/schemas/course-transcript.schema.json',
		]) {
			const response = await request.get(`${BASE}${path}`);
			expect(response.ok(), path).toBeTruthy();
		}
	});

	test('solution lineage is taught and transferred across solution, capture, and proposal', async ({
		page,
		request,
	}) => {
		await page.goto(`${BASE}/courses/solution-shaping-adoption/`, { waitUntil: 'domcontentloaded' });
		await expect(
			page.getByText(
				'Why should we not deliver the theoretical ideal, and what evidence supports every degradation from it?',
			),
		).toBeVisible();

		const solution = await (
			await request.get(`${BASE}/files/courses/solution-shaping-adoption/transcript.json`)
		).json();
		expect(solution.full_text).toContain('theoretical, practical, and actual solutioning methodology');
		expect(solution.full_text).toContain('Build a degradation record for every proposed change');

		const capture = await (await request.get(`${BASE}/files/courses/capture-201/transcript.json`)).json();
		expect(capture.full_text).toContain('theoretical ideal developed by the solution team');
		expect(capture.full_text).toContain('degradation record');

		const proposals = await (await request.get(`${BASE}/files/courses/proposals-201/transcript.json`)).json();
		expect(proposals.full_text).toContain('remain consistent with the accepted degradation record');
		expect(proposals.full_text).toContain('unowned degradation');
	});
});
