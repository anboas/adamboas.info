import { test, expect } from '@playwright/test';
import { getWritingAudioTracks } from '../src/utils/writingAudio';

const BASE = process.env.SITE_BASE ?? 'https://www.adamboas.com';

test.describe('writing controls regression', () => {
	test('paper code blocks use a readable web shell without page overflow', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(`${BASE}/writing/code-as-policy/`, { waitUntil: 'networkidle' });

		const blocks = page.locator('.paper-content .code-block-shell');
		await expect(blocks.first()).toBeVisible();
		expect(await blocks.count()).toBeGreaterThan(5);

		const yamlBlock = blocks.filter({ has: page.locator('.code-language', { hasText: 'YAML' }) }).first();
		await expect(yamlBlock).toBeVisible();
		await expect(yamlBlock.locator('.code-block-header')).toBeVisible();
		await expect(yamlBlock.locator('[data-code-action="wrap"]')).toHaveAttribute('aria-pressed', 'true');
		await expect(yamlBlock.locator('[data-code-action="wrap"]')).toHaveText('Unwrap');
		await expect(yamlBlock.locator('[data-code-action="copy"]')).toHaveAttribute('aria-label', /Copy YAML code/);

		const geometry = await yamlBlock.evaluate((shell) => {
			const header = shell.querySelector('.code-block-header')?.getBoundingClientRect();
			const pre = shell.querySelector('pre')?.getBoundingClientRect();
			const code = shell.querySelector('code');
			const firstLine = shell.querySelector('code > span[id]');
			const secondLine = firstLine?.nextElementSibling;
			const firstLineBox = firstLine?.getBoundingClientRect();
			const secondLineBox = secondLine?.getBoundingClientRect();
			return {
				headerBottom: header?.bottom ?? 0,
				preTop: pre?.top ?? 0,
				lineHeight: Number.parseFloat(code ? getComputedStyle(code).lineHeight : '0'),
				lineNumber: firstLine ? getComputedStyle(firstLine, '::before').content : '',
				interLineStep: firstLineBox && secondLineBox ? secondLineBox.top - firstLineBox.top : 0,
			};
		});
		expect(geometry.headerBottom).toBeLessThanOrEqual(geometry.preTop + 1);
		expect(geometry.lineHeight).toBeGreaterThanOrEqual(19);
		expect(geometry.lineNumber).toBe('counter(codeline)');
		expect(geometry.interLineStep).toBeLessThanOrEqual(geometry.lineHeight * 1.2);

		await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
		const expectedCode = await yamlBlock.locator('code').innerText();
		await yamlBlock.locator('[data-code-action="copy"]').click();
		await expect(yamlBlock.locator('[data-code-action="copy"]')).toHaveText('Copied');
		expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(expectedCode);

		await yamlBlock.locator('[data-code-action="wrap"]').click();
		await expect(yamlBlock.locator('pre')).not.toHaveClass(/code-wrap/);
		await expect(yamlBlock.locator('[data-code-action="wrap"]')).toHaveText('Wrap');
		await expect(yamlBlock.locator('[data-code-action="wrap"]')).toHaveAttribute('aria-pressed', 'false');

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
		);
		expect(overflow).toBeLessThanOrEqual(1);
	});

	test('podcast and narration contracts remain explicit and distinct', () => {
		const tracks = getWritingAudioTracks({
			podcastPath: '/audio/writing/example-podcast.m4a',
			podcastDurationSeconds: 125,
			narrationPath: '/audio/writing/example-author-narration.m4a',
			narrationDurationSeconds: 245,
			narrationCuesPath: '/narration/writing/example.json',
		});

		expect(tracks).toHaveLength(2);
		expect(tracks[0]).toMatchObject({
			kind: 'podcast',
			label: 'NotebookLM Podcast',
			durationSeconds: 125,
		});
		expect(tracks[1]).toMatchObject({
			kind: 'author-narration',
			label: 'Narration',
			description: 'Read by Adam Boas',
			durationSeconds: 245,
			cuesPath: '/narration/writing/example.json',
			voice: 'Adam Boas',
		});
		expect(tracks[1]).not.toHaveProperty('syntheticVoice');
	});

	test('Autonomous Mission Engineering publishes canonical HTML, PDF, and mobile layout', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });

		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });
		await expect(page.locator('a[href="/writing/autonomous-mission-engineering/"]').first()).toBeVisible();

		const response = await page.goto(`${BASE}/writing/autonomous-mission-engineering/`, {
			waitUntil: 'networkidle',
		});
		expect(response?.ok()).toBeTruthy();
		await expect(page.locator('h1')).toHaveText(
			'Autonomous Mission Engineering: Turning Intent and Feedback Into Capability',
		);
		await expect(page.locator('[data-writing-published]')).toHaveText('Published Dec 8, 2026');
		await expect(page.locator('[data-writing-updated]')).toHaveText('Updated Dec 17, 2026');
		await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
		await expect(page.locator('meta[property="article:published_time"]')).toHaveAttribute(
			'content',
			'2026-12-08T22:00:00.000Z',
		);
		await expect(page.locator('meta[property="article:modified_time"]')).toHaveAttribute(
			'content',
			'2026-12-17T14:00:00.000Z',
		);
		await expect(page.locator('#route-the-stimulus-before-changing-the-capability')).toBeVisible();
		await expect(page.locator('#use-requirements-reform-as-the-institutional-entry-point')).toBeVisible();
		await expect(page.locator('#use-requirements-reform-as-the-institutional-entry-point')).toContainText(
			'Use Requirements Reform as the Institutional Entry Point',
		);
		await expect(page.locator('#illustrative-machine-readable-profile')).toBeVisible();
		await expect(page.locator('#from-architecture-to-an-implementation-profile')).toBeVisible();
		await expect(page.locator('#a-concrete-demonstration-requirement')).toBeVisible();
		await expect(page.locator('a[href="/papers/autonomous-mission-engineering.pdf"]')).toBeVisible();
		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		await expect(narration).toHaveCount(1);
		await expect(narration).toContainText('Narration');
		await expect(narration).toContainText('Read by Adam Boas');
		await expect(narration).toContainText('39:11');
		await expect(narration).not.toContainText(/AI-generated|synthetic/i);
		const narrationSource = await narration.locator('source').getAttribute('src');
		expect(narrationSource).toMatch(/\/audio\/writing\/autonomous-mission-engineering-narration\.m4a$/);
		const viewportWidth = page.viewportSize()?.width ?? 0;
		for (const selector of [
			'[data-writing-audio-kind="author-narration"]',
			'[data-writing-audio-kind="author-narration"] [data-writing-audio-header]',
			'[data-writing-audio-kind="author-narration"] a[download]',
			'[data-writing-audio-kind="author-narration"] audio',
		]) {
			const box = await page.locator(selector).boundingBox();
			expect(box, `${selector} should have a measurable mobile box`).not.toBeNull();
			expect(box!.x, `${selector} should stay inside the left viewport edge`).toBeGreaterThanOrEqual(0);
			expect(box!.x + box!.width, `${selector} should stay inside the right viewport edge`).toBeLessThanOrEqual(
				viewportWidth + 1,
			);
		}

		const pdf = await page.request.get(`${BASE}/papers/autonomous-mission-engineering.pdf`);
		expect(pdf.ok()).toBeTruthy();
		expect(pdf.headers()['content-type']).toContain('application/pdf');

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
		);
		expect(overflow).toBeLessThanOrEqual(1);

		const articleSchema = (await page.locator('script[type="application/ld+json"]').allTextContents())
			.map((value) => JSON.parse(value))
			.find((value) => value['@type'] === 'Article');
		expect(articleSchema.datePublished).toBe('2026-12-08T22:00:00.000Z');
		expect(articleSchema.dateModified).toBe('2026-12-17T14:00:00.000Z');

		const manifestResponse = await page.request.get(`${BASE}/writing/manifest.json`);
		expect(manifestResponse.ok()).toBeTruthy();
		const manifest = await manifestResponse.json();
		expect(manifest.schema_version).toBe('1.5');
		const manifestEntry = manifest.entries.find(
			(entry: { id: string }) => entry.id === 'autonomous-mission-engineering',
		);
		expect(manifestEntry.published_at).toBe('2026-12-08T22:00:00.000Z');
		expect(manifestEntry.updated_at).toBe('2026-12-17T14:00:00.000Z');
		const publishedTimes = manifest.entries.map((entry: { published_at: string }) => Date.parse(entry.published_at));
		expect(publishedTimes).toEqual([...publishedTimes].sort((a, b) => b - a));

		const rssResponse = await page.request.get(`${BASE}/rss.xml`);
		expect(rssResponse.ok()).toBeTruthy();
		const rss = await rssResponse.text();
		const ameItem = rss
			.match(/<item>[\s\S]*?<\/item>/g)
			?.find((item) => item.includes('<title>Autonomous Mission Engineering:'));
		expect(ameItem).toContain('<pubDate>Tue, 08 Dec 2026 22:00:00 GMT</pubDate>');
	});

	test('Autonomous Mission Engineering router heading stays inside its card', async ({ page }) => {
		const response = await page.goto(
			`${BASE}/papers/autonomous-mission-engineering/diagrams/autonomous_mission_engineering_architecture.svg`,
			{ waitUntil: 'load' },
		);
		expect(response?.ok()).toBeTruthy();

		const geometry = await page.evaluate(() => {
			const title = document.querySelector<SVGGraphicsElement>('#stimulus-router-title');
			const card = document.querySelector<SVGGraphicsElement>('#stimulus-router-card');
			if (!title || !card) throw new Error('Router geometry hooks are missing');
			const titleBox = title.getBBox();
			const cardBox = card.getBBox();
			return {
				left: titleBox.x - cardBox.x,
				right: cardBox.x + cardBox.width - (titleBox.x + titleBox.width),
				top: titleBox.y - cardBox.y,
				bottom: cardBox.y + cardBox.height - (titleBox.y + titleBox.height),
			};
		});

		expect(geometry.left).toBeGreaterThanOrEqual(20);
		expect(geometry.right).toBeGreaterThanOrEqual(20);
		expect(geometry.top).toBeGreaterThanOrEqual(20);
		expect(geometry.bottom).toBeGreaterThanOrEqual(20);
	});

	test('podcast and narration UI and typed manifest metadata remain explicit', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(`${BASE}/writing/acp-ra/`, { waitUntil: 'networkidle' });
		const podcast = page.locator('[data-writing-audio-kind="podcast"]');
		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		await expect(podcast).toHaveCount(1);
		await expect(podcast).toContainText('NotebookLM Podcast');
		await expect(podcast).toContainText('AI-generated conversation');
		await expect(narration).toHaveCount(1);
		await expect(narration).toContainText('Narration');
		await expect(narration).toContainText('Read by Adam Boas');
		await expect(narration).toContainText('1:12:14');
		await expect(narration).not.toContainText(/AI-generated|synthetic/i);
		const podcastSource = await podcast.locator('source').getAttribute('src');
		const narrationSource = await narration.locator('source').getAttribute('src');
		expect(podcastSource).toBeTruthy();
		expect(narrationSource).toMatch(/\/audio\/writing\/acp-ra-narration\.m4a$/);
		const viewportWidth = page.viewportSize()?.width ?? 0;
		for (const selector of [
			'[data-writing-audio-kind="author-narration"]',
			'[data-writing-audio-kind="author-narration"] [data-writing-audio-header]',
			'[data-writing-audio-kind="author-narration"] a[download]',
			'[data-writing-audio-kind="author-narration"] audio',
		]) {
			const box = await page.locator(selector).boundingBox();
			expect(box, `${selector} should have a measurable mobile box`).not.toBeNull();
			expect(box!.x, `${selector} should stay inside the left viewport edge`).toBeGreaterThanOrEqual(0);
			expect(box!.x + box!.width, `${selector} should stay inside the right viewport edge`).toBeLessThanOrEqual(
				viewportWidth + 1,
			);
		}

		const manifestResponse = await page.request.get(`${BASE}/writing/manifest.json`);
		expect(manifestResponse.ok()).toBeTruthy();
		const manifest = await manifestResponse.json();
		expect(manifest.schema_version).toBe('1.5');
		const narrationEntry = manifest.entries.find(
			(entry: { id: string }) => entry.id === 'autonomous-mission-engineering',
		);
		const podcastEntry = manifest.entries.find((entry: { id: string }) => entry.id === 'acp-ra');
		expect(narrationEntry.has_audio).toBe(true);
		expect(narrationEntry.has_author_narration).toBe(true);
		expect(narrationEntry.has_synchronized_author_narration).toBe(true);
		expect(narrationEntry.has_sentence_synchronized_author_narration).toBe(true);
		expect(narrationEntry.author_narration_sync_granularity).toBe('sentence');
		expect(narrationEntry.has_podcast).toBe(false);
		expect(narrationEntry.author_narration_url).toMatch(
			/\/audio\/writing\/autonomous-mission-engineering-narration\.m4a$/,
		);
		expect(narrationEntry.audio_tracks).toHaveLength(1);
		expect(narrationEntry.audio_tracks[0]).toMatchObject({
			kind: 'author-narration',
			label: 'Narration',
			description: 'Read by Adam Boas',
			duration_seconds: 2350.84,
			voice: 'Adam Boas',
		});
		expect(narrationEntry.audio_tracks[0]).not.toHaveProperty('synthetic_voice');
		expect(narrationEntry.author_narration_cues_url).toMatch(
			/\/narration\/writing\/autonomous-mission-engineering\.json$/,
		);
		expect(narrationEntry.audio_tracks[0].cues_url).toBe(narrationEntry.author_narration_cues_url);
		expect(narrationEntry.audio_tracks[0].sync_granularity).toBe('sentence');
		expect(podcastEntry.has_podcast).toBe(true);
		expect(podcastEntry.has_author_narration).toBe(true);
		expect(podcastEntry.has_synchronized_author_narration).toBe(true);
		expect(podcastEntry.has_sentence_synchronized_author_narration).toBe(true);
		expect(podcastEntry.audio_tracks).toHaveLength(2);
		expect(podcastEntry.audio_tracks[0].kind).toBe('podcast');
		expect(podcastEntry.audio_tracks[0].label).toBe('NotebookLM Podcast');
		expect(podcastEntry.audio_tracks[0].duration_seconds).toBeGreaterThan(0);
		expect(podcastEntry.audio_tracks[0]).not.toHaveProperty('synthetic_voice');
		expect(podcastEntry.audio_tracks[1]).toMatchObject({
			kind: 'author-narration',
			label: 'Narration',
			description: 'Read by Adam Boas',
			duration_seconds: 4333.7,
			voice: 'Adam Boas',
		});
		expect(podcastEntry.audio_tracks[1]).not.toHaveProperty('synthetic_voice');
		expect(podcastEntry.author_narration_cues_url).toMatch(/\/narration\/writing\/acp-ra\.json$/);
		expect(podcastEntry.audio_tracks[1].cues_url).toBe(podcastEntry.author_narration_cues_url);
		expect(podcastEntry.audio_tracks[1].sync_granularity).toBe('sentence');
		expect(podcastEntry.podcast_url).toMatch(/\/audio\/writing\/acp-ra\.m4a$/);
		expect(podcastEntry.author_narration_url).toMatch(/\/audio\/writing\/acp-ra-narration\.m4a$/);
		if (podcastSource!.startsWith('http')) {
			expect(podcastEntry.podcast_url).toBe(podcastSource);
			expect(podcastEntry.audio_tracks[0].url).toBe(podcastSource);
			expect(podcastEntry.author_narration_url).toBe(narrationSource);
			expect(podcastEntry.audio_tracks[1].url).toBe(narrationSource);
		}

		const articleSchema = (await page.locator('script[type="application/ld+json"]').allTextContents())
			.map((value) => JSON.parse(value))
			.find((value) => value['@type'] === 'Article');
		expect(articleSchema.associatedMedia[0].contentUrl).toMatch(/\/audio\/writing\/acp-ra\.m4a$/);
		if (podcastSource!.startsWith('http')) expect(articleSchema.associatedMedia[0].contentUrl).toBe(podcastSource);
		expect(articleSchema.associatedMedia[1].contentUrl).toMatch(/\/audio\/writing\/acp-ra-narration\.m4a$/);
		expect(articleSchema.associatedMedia[1].name).toBe(
			'Agent Control Plane Reference Architecture (ACP-RA) — Narration',
		);
		expect(articleSchema.associatedMedia[1]).not.toHaveProperty('syntheticVoice');
	});

	test('paper audio stays compact while narration tools remain available on demand', async ({ page }) => {
		await page.setViewportSize({ width: 1440, height: 1000 });
		await page.goto(`${BASE}/writing/caf-ra/`, { waitUntil: 'networkidle' });

		const podcast = page.locator('[data-writing-audio-kind="podcast"]');
		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		const sync = narration.locator('[data-narration-sync]');
		await expect(podcast).toBeVisible();
		await expect(narration).toBeVisible();
		await expect(sync).toBeVisible();
		await expect(sync).not.toHaveAttribute('open', '');

		const podcastBox = await podcast.boundingBox();
		const narrationBox = await narration.boundingBox();
		expect(podcastBox).not.toBeNull();
		expect(narrationBox).not.toBeNull();
		expect(podcastBox!.height).toBeLessThan(140);
		expect(narrationBox!.height).toBeLessThan(180);
		expect(podcastBox!.height).toBeLessThan(narrationBox!.height);

		await sync.locator('summary').click();
		await expect(sync).toHaveAttribute('open', '');
		await expect(sync.locator('[data-narration-current-link]')).toBeVisible();
		await expect(sync.locator('[data-narration-section-select]')).toBeVisible();
		await expect(sync.locator('[data-narration-follow]')).toBeVisible();
	});

	test('CAF-RA publishes distinct Podcast and Narration tracks', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(`${BASE}/writing/caf-ra/`, { waitUntil: 'networkidle' });

		const podcast = page.locator('[data-writing-audio-kind="podcast"]');
		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		const sync = narration.locator('[data-narration-sync]');
		await expect(podcast).toHaveCount(1);
		await expect(podcast).toContainText('NotebookLM Podcast');
		await expect(podcast).toContainText('AI-generated conversation');
		await expect(narration).toHaveCount(1);
		await expect(narration).toContainText('Narration');
		await expect(narration).toContainText('Read by Adam Boas');
		await expect(narration).toContainText('50:56');
		await expect(narration).not.toContainText(/AI-generated|synthetic/i);

		const podcastSource = await podcast.locator('source').getAttribute('src');
		const narrationSource = await narration.locator('source').getAttribute('src');
		expect(podcastSource).toMatch(/\/audio\/writing\/caf-ra\.m4a$/);
		expect(narrationSource).toMatch(/\/audio\/writing\/caf-ra-narration\.m4a$/);

		const viewportWidth = page.viewportSize()?.width ?? 0;
		await sync.locator('summary').click();
		await expect(sync).toHaveAttribute('open', '');
		for (const selector of [
			'[data-writing-audio-kind="author-narration"]',
			'[data-writing-audio-kind="author-narration"] [data-writing-audio-header]',
			'[data-writing-audio-kind="author-narration"] a[download]',
			'[data-writing-audio-kind="author-narration"] audio',
		]) {
			const box = await page.locator(selector).boundingBox();
			expect(box, `${selector} should have a measurable mobile box`).not.toBeNull();
			expect(box!.x, `${selector} should stay inside the left viewport edge`).toBeGreaterThanOrEqual(0);
			expect(box!.x + box!.width, `${selector} should stay inside the right viewport edge`).toBeLessThanOrEqual(
				viewportWidth + 1,
			);
		}

		const manifestResponse = await page.request.get(`${BASE}/writing/manifest.json`);
		expect(manifestResponse.ok()).toBeTruthy();
		const manifest = await manifestResponse.json();
		const entry = manifest.entries.find((value: { id: string }) => value.id === 'caf-ra');
		expect(entry.has_podcast).toBe(true);
		expect(entry.has_author_narration).toBe(true);
		expect(entry.has_synchronized_author_narration).toBe(true);
		expect(entry.audio_tracks).toHaveLength(2);
		expect(entry.audio_tracks[1]).toMatchObject({
			kind: 'author-narration',
			label: 'Narration',
			description: 'Read by Adam Boas',
			duration_seconds: 3056.46,
			voice: 'Adam Boas',
		});
		expect(entry.audio_tracks[1]).not.toHaveProperty('synthetic_voice');
		expect(entry.author_narration_cues_url).toMatch(/\/narration\/writing\/caf-ra\.json$/);
		expect(entry.audio_tracks[1].cues_url).toBe(entry.author_narration_cues_url);
	});

	test('narration follows aligned section and sentence cues without taking scroll control by default', async ({
		page,
	}) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(`${BASE}/writing/caf-ra/`, { waitUntil: 'networkidle' });

		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		await expect(narration).toHaveAttribute('data-narration-sync-state', 'ready');
		await expect(narration).toHaveAttribute('data-narration-sentence-state', 'ready');
		await expect(narration).toHaveAttribute('data-narration-sentence-count', '382');
		const sync = narration.locator('[data-narration-sync]');
		await expect(sync).toBeVisible();
		await expect(sync.locator('[data-narration-follow]')).not.toBeChecked();
		await expect(sync.locator('[data-narration-current-link]')).toHaveText(
			'Continuous Assurance Fabric Reference Architecture (CAF-RA)',
		);
		await expect(sync.locator('[data-narration-section-select] option')).toHaveCount(40);

		const cueResponse = await page.request.get(`${BASE}/narration/writing/caf-ra.json`);
		expect(cueResponse.ok()).toBeTruthy();
		const cuePayload = await cueResponse.json();
		expect(cuePayload.schema_version).toBe('2.0');
		expect(cuePayload.sentences).toHaveLength(382);
		const scoreIndex = cuePayload.cues.findIndex((cue: { section_id: string }) => cue.section_id === 'score');
		expect(scoreIndex).toBeGreaterThan(0);
		const scoreCue = cuePayload.cues[scoreIndex];
		await page.evaluate((time) => {
			const audio = document.querySelector('[data-writing-audio-kind="author-narration"] audio');
			if (!(audio instanceof HTMLAudioElement)) throw new Error('Narration audio missing');
			Object.defineProperty(audio, 'currentTime', { configurable: true, value: time });
			audio.dispatchEvent(new Event('timeupdate'));
		}, scoreCue.start + 0.05);

		await expect(sync.locator('[data-narration-current-link]')).toHaveText('SCORE');
		await expect(page.locator('#score')).toHaveAttribute('data-narration-active', 'true');
		await expect(page.locator('[data-writing-toc] a[href="#score"]')).toHaveAttribute('data-narration-active', 'true');
		expect(await page.locator('[data-narration-active-block="true"]').count()).toBeGreaterThan(0);

		const scoreSentence = cuePayload.sentences.find((cue: { section_id: string }) => cue.section_id === 'score');
		expect(scoreSentence).toBeTruthy();
		await page.evaluate((time) => {
			const audio = document.querySelector('[data-writing-audio-kind="author-narration"] audio');
			if (!(audio instanceof HTMLAudioElement)) throw new Error('Narration audio missing');
			Object.defineProperty(audio, 'currentTime', { configurable: true, value: time });
			audio.dispatchEvent(new Event('timeupdate'));
		}, scoreSentence.start + 0.02);
		await expect(page.locator('[data-narration-active-sentence="true"]')).toHaveCount(1);
		const highlightedSentence = await page.evaluate(() => {
			const highlight = CSS.highlights?.get('narration-sentence');
			return highlight
				? Array.from(highlight)
						.map((range) => range.toString())
						.join(' ')
				: '';
		});
		expect(highlightedSentence).toBe(scoreSentence.text);
		const highlightStyle = await page.locator('style[data-narration-sentence-style]').textContent();
		expect(highlightStyle).toContain('background-color: rgba(34, 211, 238, 0.24)');
		expect(highlightStyle).not.toContain('text-decoration');
		const activeBlockStyle = await page
			.locator('p[data-narration-active-block="true"]')
			.first()
			.evaluate((node) => {
				const style = getComputedStyle(node);
				return { backgroundColor: style.backgroundColor, boxShadow: style.boxShadow };
			});
		expect(activeBlockStyle.backgroundColor).toBe('rgba(0, 0, 0, 0)');
		expect(activeBlockStyle.boxShadow).toContain('rgba(34, 211, 238, 0.16)');

		const viewportWidth = page.viewportSize()?.width ?? 0;
		await sync.locator('summary').click();
		await expect(sync).toHaveAttribute('open', '');
		for (const selector of [
			'[data-narration-sync]',
			'[data-narration-current-link]',
			'[data-narration-section-select]',
		]) {
			const box = await narration.locator(selector).boundingBox();
			expect(box, `${selector} should have a measurable mobile box`).not.toBeNull();
			expect(box!.x).toBeGreaterThanOrEqual(0);
			expect(box!.x + box!.width).toBeLessThanOrEqual(viewportWidth + 1);
		}
	});

	test('all narrated papers resolve every published sentence range', async ({ page }) => {
		for (const paper of [
			{ slug: 'autonomous-mission-engineering', sentences: 392 },
			{ slug: 'acp-ra', sentences: 723 },
			{ slug: 'caf-ra', sentences: 382 },
			{ slug: 'capacity-to-absorb-change', sentences: 110 },
			{ slug: 'agentic-information-enterprise', sentences: 469 },
			{ slug: 'agentic-force-creation', sentences: 212 },
		]) {
			await page.goto(`${BASE}/writing/${paper.slug}/`, { waitUntil: 'networkidle' });
			const narration = page.locator('[data-writing-audio-kind="author-narration"]');
			await expect(narration).toHaveAttribute('data-narration-sentence-state', 'ready');
			await expect(narration).toHaveAttribute('data-narration-sentence-count', String(paper.sentences));

			const response = await page.request.get(`${BASE}/narration/writing/${paper.slug}.json`);
			expect(response.ok()).toBeTruthy();
			const payload = await response.json();
			expect(payload.sentences).toHaveLength(paper.sentences);
			const sentence = payload.sentences[Math.floor(payload.sentences.length / 2)];
			await page.evaluate((time) => {
				const audio = document.querySelector('[data-writing-audio-kind="author-narration"] audio');
				if (!(audio instanceof HTMLAudioElement)) throw new Error('Narration audio missing');
				Object.defineProperty(audio, 'currentTime', { configurable: true, value: time });
				audio.dispatchEvent(new Event('timeupdate'));
			}, sentence.start + 0.02);
			await expect(page.locator('[data-narration-active-sentence="true"]')).toHaveCount(1);
			const rangeText = await page.evaluate(() => {
				const highlight = CSS.highlights?.get('narration-sentence');
				return highlight
					? Array.from(highlight)
							.map((range) => range.toString())
							.join(' ')
					: '';
			});
			expect(rangeText).toBe(sentence.text);
		}
	});

	test('narration remains playable when synchronized cue data is malformed', async ({ page }) => {
		await page.route('**/narration/writing/caf-ra.json', async (route) => {
			await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ cues: [] }) });
		});
		await page.goto(`${BASE}/writing/caf-ra/`, { waitUntil: 'networkidle' });

		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		await expect(narration).toHaveAttribute('data-narration-sync-state', 'unavailable');
		await expect(narration.locator('[data-narration-sync]')).toBeHidden();
		await expect(narration.locator('audio')).toBeVisible();
	});

	test('capacity paper publishes its canonical HTML, PDF, and mobile layout', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });

		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });
		await expect(page.locator('a[href="/writing/capacity-to-absorb-change/"]').first()).toBeVisible();

		const response = await page.goto(`${BASE}/writing/capacity-to-absorb-change/`, { waitUntil: 'networkidle' });
		expect(response?.ok()).toBeTruthy();
		await expect(page.locator('h1')).toHaveText('The Next Software Bottleneck Is the Capacity to Absorb Change');
		await expect(page.locator('#connect-authority-evidence-and-acceptance')).toBeVisible();
		await expect(page.locator('#prove-capacity-not-activity')).toBeVisible();
		await expect(page.locator('a[href="/papers/capacity-to-absorb-change.pdf"]')).toBeVisible();
		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		await expect(narration).toHaveCount(1);
		await expect(narration).toContainText('Narration');
		await expect(narration).toContainText('Read by Adam Boas');
		await expect(narration).toContainText('11:39');
		await expect(narration).not.toContainText(/AI-generated|synthetic/i);
		await expect(narration).toHaveAttribute('data-narration-sync-state', 'ready');
		await expect(narration).toHaveAttribute('data-narration-sentence-count', '110');
		await expect(narration.locator('[data-narration-section-select] option')).toHaveCount(11);
		expect(await narration.locator('source').getAttribute('src')).toMatch(
			/\/audio\/writing\/capacity-to-absorb-change-narration\.m4a$/,
		);
		const pageviews = page.locator('.pageviews-chip');
		await expect(pageviews).toHaveAttribute('data-pageviews-state', /pending|counted/);
		await expect(pageviews).not.toHaveText(/^0 views/);
		await expect(page.locator('meta[name="description"]')).toHaveAttribute(
			'content',
			/capacity to verify, accept, field, and sustain/,
		);

		const pdf = await page.request.get(`${BASE}/papers/capacity-to-absorb-change.pdf`);
		expect(pdf.ok()).toBeTruthy();
		expect(pdf.headers()['content-type']).toContain('application/pdf');

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
		);
		expect(overflow).toBeLessThanOrEqual(1);
	});

	test('Agentic Information Enterprise publishes synchronized Narration and mobile containment', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });

		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });
		await expect(page.locator('a[href="/writing/agentic-information-enterprise/"]').first()).toBeVisible();

		const response = await page.goto(`${BASE}/writing/agentic-information-enterprise/`, {
			waitUntil: 'networkidle',
		});
		expect(response?.ok()).toBeTruthy();
		await expect(page.locator('h1')).toHaveText(
			'The Agentic Information Enterprise: A DoW CIO Operating Concept for Governed Workforce Creation',
		);
		await expect(page.locator('[id="4-the-workforce-operating-model"]')).toBeVisible();
		await expect(page.locator('#appendix-b-minimum-portability-and-standards-map')).toBeVisible();
		await expect(page.locator('a[href="/papers/agentic-information-enterprise.pdf"]')).toBeVisible();

		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		await expect(narration).toHaveCount(1);
		await expect(narration).toContainText('Narration');
		await expect(narration).toContainText('Read by Adam Boas');
		await expect(narration).toContainText('54:52');
		await expect(narration).not.toContainText(/AI-generated|synthetic/i);
		await expect(narration).toHaveAttribute('data-narration-sync-state', 'ready');
		await expect(narration).toHaveAttribute('data-narration-sentence-count', '469');
		await expect(narration.locator('[data-narration-section-select] option')).toHaveCount(33);
		expect(await narration.locator('source').getAttribute('src')).toMatch(
			/\/audio\/writing\/agentic-information-enterprise-narration\.m4a$/,
		);

		const cueResponse = await page.request.get(`${BASE}/narration/writing/agentic-information-enterprise.json`);
		expect(cueResponse.ok()).toBeTruthy();
		const cuePayload = await cueResponse.json();
		expect(cuePayload.schema_version).toBe('2.0');
		expect(cuePayload.cues).toHaveLength(33);
		expect(cuePayload.sentences).toHaveLength(469);

		const pdf = await page.request.get(`${BASE}/papers/agentic-information-enterprise.pdf`);
		expect(pdf.ok()).toBeTruthy();
		expect(pdf.headers()['content-type']).toContain('application/pdf');

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
		);
		expect(overflow).toBeLessThanOrEqual(1);
	});

	test('Force Creation publishes synchronized Narration and mobile containment', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });

		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });
		await expect(page.locator('a[href="/writing/agentic-force-creation/"]')).toHaveCount(1);

		const response = await page.goto(`${BASE}/writing/agentic-force-creation/`, {
			waitUntil: 'networkidle',
		});
		expect(response?.ok()).toBeTruthy();
		await expect(page.locator('h1')).toHaveText('From AI Force Multiplication to Force Creation');
		await expect(
			page.locator('#trust-scope-framework-defining-and-operationalizing-trust-in-agentic-systems'),
		).toBeVisible();
		await expect(page.locator('#appendix-workforce-roles-and-what-good-looks-like')).toBeVisible();
		await expect(page.locator('a[href="/papers/agentic-force-creation.pdf"]')).toBeVisible();

		const narration = page.locator('[data-writing-audio-kind="author-narration"]');
		await expect(narration).toHaveCount(1);
		await expect(narration).toContainText('Narration');
		await expect(narration).toContainText('Read by Adam Boas');
		await expect(narration).toContainText('32:46');
		await expect(narration).not.toContainText(/AI-generated|synthetic/i);
		await expect(narration).toHaveAttribute('data-narration-sync-state', 'ready');
		await expect(narration).toHaveAttribute('data-narration-sentence-count', '212');
		await expect(narration.locator('[data-narration-section-select] option')).toHaveCount(24);
		expect(await narration.locator('source').getAttribute('src')).toMatch(
			/\/audio\/writing\/agentic-force-creation-narration\.m4a$/,
		);

		const cueResponse = await page.request.get(`${BASE}/narration/writing/agentic-force-creation.json`);
		expect(cueResponse.ok()).toBeTruthy();
		const cuePayload = await cueResponse.json();
		expect(cuePayload.schema_version).toBe('2.0');
		expect(cuePayload.cues).toHaveLength(24);
		expect(cuePayload.sentences).toHaveLength(212);

		const pdf = await page.request.get(`${BASE}/papers/agentic-force-creation.pdf`);
		expect(pdf.ok()).toBeTruthy();
		expect(pdf.headers()['content-type']).toContain('application/pdf');

		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth,
		);
		expect(overflow).toBeLessThanOrEqual(1);
	});

	test('exposes only the current writing controls', async ({ page }) => {
		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });

		await expect(page.getByRole('heading', { name: 'Featured', exact: true })).toHaveCount(0);
		await expect(page.getByText('Start here.', { exact: true })).toHaveCount(0);

		await expect(page.locator('[data-writing-set-all]')).toHaveAttribute('data-tooltip', /\S+/);
		await expect(page.locator('[data-writing-set-all]')).toHaveCSS('cursor', 'pointer');
		for (const type of ['paper', 'note', 'memo']) {
			await expect(page.locator(`[data-writing-type-toggle="${type}"]`)).toHaveAttribute('data-tooltip', /\S+/);
		}
		await expect(page.locator('[data-writing-search]')).toBeVisible();
		await expect(page.locator('[data-writing-sort]')).toBeVisible();
		await expect(page.locator('[data-writing-clear]')).toBeVisible();
		await expect(page.locator('[data-writing-clear]')).toBeDisabled();
		await expect(page.locator('a[href="/writing/tags/"]')).toHaveCount(1);

		await expect(
			page.locator(
				'[data-writing-quick], [data-writing-density-toggle], [data-writing-view-toggle], [data-writing-timeline], [data-writing-tag-chip]',
			),
		).toHaveCount(0);
	});

	test('mobile readers can reach the full writing index', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });

		const previousPageButton = page.locator('[data-writing-page-prev]');
		const nextPageButton = page.locator('[data-writing-page-next]');
		await nextPageButton.scrollIntoViewIfNeeded();
		await expect(previousPageButton).toBeVisible();
		await expect(nextPageButton).toBeVisible();
		await expect(page.locator('[data-writing-page-first]')).toBeHidden();
		await expect(page.locator('[data-writing-page-last]')).toBeHidden();

		for (const control of [previousPageButton, nextPageButton]) {
			const box = await control.boundingBox();
			expect(box?.height).toBeGreaterThanOrEqual(44);
		}

		const scrollMetrics = await page.evaluate(() => ({
			scrollY: window.scrollY,
			documentHeight: document.documentElement.scrollHeight,
			bodyHeight: document.body.scrollHeight,
		}));
		expect(scrollMetrics.scrollY).toBeGreaterThan(500);
		expect(scrollMetrics.documentHeight).toBeGreaterThanOrEqual(scrollMetrics.bodyHeight);
	});

	test('mobile filters use touch targets, full-width search, and live result counts', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });

		await expect(page.locator('#global-shortcuts-fab')).toBeHidden();
		await expect(page.locator('#global-shortcut-leader')).toBeHidden();

		const controls = [
			page.locator('[data-writing-set-all]'),
			...['paper', 'note', 'memo'].map((type) => page.locator(`[data-writing-type-toggle="${type}"]`)),
			page.locator('[data-writing-search]'),
			page.locator('[data-writing-sort]'),
			page.locator('[data-writing-clear]'),
			page.locator('a[href="/writing/tags/"]'),
		];
		for (const control of controls) {
			const box = await control.boundingBox();
			expect(box?.height).toBeGreaterThanOrEqual(44);
		}

		const search = page.locator('[data-writing-search]');
		const searchBox = await search.boundingBox();
		expect(searchBox?.width).toBeGreaterThanOrEqual(320);

		const cards = page.locator('[data-writing-card]');
		await expect(page.locator('[data-writing-result-count]')).toHaveText(`${await cards.count()} published items`);

		await search.fill('control plane');
		const visibleCount = await page.locator('[data-writing-card]:visible').count();
		await expect(page.locator('[data-writing-result-count]')).toHaveText(
			`${visibleCount} ${visibleCount === 1 ? 'match' : 'matches'}`,
		);

		await page.setViewportSize({ width: 1024, height: 768 });
		await expect(page.locator('#global-shortcuts-fab')).toBeVisible();
	});

	test('mobile card titles and descriptions use the full content width below metadata', async ({ page }) => {
		await page.setViewportSize({ width: 390, height: 844 });

		for (const surface of [
			{
				path: '/writing/',
				card: '[data-writing-card]:visible',
				title: '[data-writing-card-title]',
				description: '[data-writing-card-description]',
			},
			{
				path: '/',
				card: '[data-writing-compact-card]',
				title: '[data-writing-card-title]',
				description: '[data-writing-card-description]',
			},
		]) {
			await page.goto(`${BASE}${surface.path}`, { waitUntil: 'networkidle' });
			const card = page.locator(surface.card).first();
			const title = card.locator(surface.title);
			const description = card.locator(surface.description);
			await expect(title).toBeVisible();
			await expect(description).toBeVisible();

			const geometry = await card.evaluate((element, selectors) => {
				const titleElement = element.querySelector(selectors.title);
				const descriptionElement = element.querySelector(selectors.description);
				if (!(titleElement instanceof HTMLElement) || !(descriptionElement instanceof HTMLElement)) return null;

				const cardRect = element.getBoundingClientRect();
				const titleRect = titleElement.getBoundingClientRect();
				const descriptionRect = descriptionElement.getBoundingClientRect();
				const cardStyle = getComputedStyle(element);
				const titleStyle = getComputedStyle(titleElement);
				const descriptionStyle = getComputedStyle(descriptionElement);
				return {
					availableWidth:
						cardRect.width -
						Number.parseFloat(cardStyle.borderLeftWidth) -
						Number.parseFloat(cardStyle.borderRightWidth) -
						Number.parseFloat(cardStyle.paddingLeft) -
						Number.parseFloat(cardStyle.paddingRight),
					titleWidth: titleRect.width,
					titleLineClamp: titleStyle.getPropertyValue('-webkit-line-clamp'),
					descriptionWidth: descriptionRect.width,
					descriptionLineClamp: descriptionStyle.getPropertyValue('-webkit-line-clamp'),
				};
			}, surface);

			expect(geometry).not.toBeNull();
			expect(geometry!.titleWidth).toBeGreaterThanOrEqual(geometry!.availableWidth - 1);
			expect(geometry!.titleLineClamp).toBe('2');
			expect(geometry!.descriptionWidth).toBeGreaterThanOrEqual(geometry!.availableWidth - 1);
			expect(geometry!.descriptionLineClamp).toBe('3');
		}
	});

	test('type filters sync to the URL and never allow an empty selection', async ({ page }) => {
		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });

		const all = page.locator('[data-writing-set-all]');
		const paper = page.locator('[data-writing-type-toggle="paper"]');
		const note = page.locator('[data-writing-type-toggle="note"]');
		const memo = page.locator('[data-writing-type-toggle="memo"]');

		await note.click();
		await memo.click();
		await expect(paper).toHaveAttribute('aria-pressed', 'true');
		await expect(note).toHaveAttribute('aria-pressed', 'false');
		await expect(memo).toHaveAttribute('aria-pressed', 'false');
		await expect(all).toHaveAttribute('aria-pressed', 'false');
		await expect(page.locator('[data-writing-clear]')).toBeEnabled();
		await expect.poll(() => new URL(page.url()).searchParams.get('types')).toBe('paper');

		const visibleTypes = await page
			.locator('[data-writing-card]:visible')
			.evaluateAll((cards) => cards.map((card) => card.getAttribute('data-type')));
		expect(visibleTypes.length).toBeGreaterThan(0);
		expect(new Set(visibleTypes)).toEqual(new Set(['paper']));

		await paper.click();
		await expect(paper).toHaveAttribute('aria-pressed', 'true');

		await all.click();
		await expect(all).toHaveAttribute('aria-pressed', 'true');
		await expect(page.locator('[data-writing-clear]')).toBeDisabled();
		await expect.poll(() => new URL(page.url()).searchParams.has('types')).toBe(false);
	});

	test('search, sort, pagination, and clear remain deterministic', async ({ page }) => {
		await page.goto(`${BASE}/writing/`, { waitUntil: 'networkidle' });

		const search = page.locator('[data-writing-search]');
		const clear = page.locator('[data-writing-clear]');
		await expect(clear).toBeDisabled();
		await search.fill('next software bottleneck');
		await expect(clear).toBeEnabled();
		await expect(page.locator('[data-writing-card]:visible')).toHaveCount(1);
		await expect(page.locator('[data-writing-card]:visible')).toHaveAttribute(
			'data-title',
			'The Next Software Bottleneck Is the Capacity to Absorb Change',
		);
		await expect(page.locator('[data-writing-chips]')).toContainText('Query: next software bottleneck');
		await expect.poll(() => new URL(page.url()).searchParams.get('q')).toBe('next software bottleneck');

		await clear.click();
		await expect(search).toHaveValue('');
		await expect(clear).toBeDisabled();
		await expect.poll(() => new URL(page.url()).searchParams.has('q')).toBe(false);

		await search.fill('expanding the department');
		await expect(page.locator('[data-writing-card]:visible')).toHaveCount(1);
		await expect(page.locator('[data-writing-card]:visible')).toHaveAttribute(
			'data-title',
			'The Next Software Bottleneck Is the Capacity to Absorb Change',
		);
		await expect(page.locator('[data-writing-result-count]')).toHaveText('1 match');
		await clear.click();

		await page.locator('[data-writing-sort]').selectOption('oldest');
		await expect(clear).toBeEnabled();
		await expect.poll(() => new URL(page.url()).searchParams.get('sort')).toBe('oldest');
		const visibleDates = await page
			.locator('[data-writing-card]:visible')
			.evaluateAll((cards) => cards.map((card) => Number(card.getAttribute('data-date-ms'))));
		expect(visibleDates.every((date, index) => index === 0 || visibleDates[index - 1] <= date)).toBe(true);

		await expect(page.locator('[data-writing-pagination]')).toBeVisible();
		await page.locator('[data-writing-page-last]').click();
		await expect.poll(() => Number(new URL(page.url()).searchParams.get('page'))).toBeGreaterThan(1);
		await expect(page.locator('[data-writing-page-last]')).toBeDisabled();

		await clear.click();
		await expect(page.locator('[data-writing-sort]')).toHaveValue('newest');
		await expect(clear).toBeDisabled();
		await expect.poll(() => new URL(page.url()).search).toBe('');
	});

	test('retired preferences and URL parameters cannot create a hidden mode', async ({ page }) => {
		await page.addInitScript(() => {
			window.localStorage.setItem(
				'writing:index:view-prefs:v1',
				JSON.stringify({
					types: ['paper'],
					density: 'compact',
					view: 'timeline',
					quick: { hasAudio: true, recent30: true },
				}),
			);
		});

		await page.goto(`${BASE}/writing/?view=timeline&audio=1&recent=1&density=compact&papers=1`, {
			waitUntil: 'networkidle',
		});

		await expect(page.locator('[data-writing-list]')).toBeVisible();
		await expect(page.locator('[data-writing-card]:visible').first()).toBeVisible();
		await expect(page.locator('[data-writing-set-all]')).toHaveAttribute('aria-pressed', 'true');
		await expect.poll(() => new URL(page.url()).search).toBe('');
	});
});
