import type { APIRoute } from 'astro';
import { absoluteUrl } from '../config/site';

export const prerender = true;

export const GET: APIRoute = () => {
	const body = [
		'# Adam Boas (adamboas.com)',
		'',
		'> Public profile, selected strategic work, writing, event intelligence, and capability mapping.',
		'',
		'## Canonical',
		`- ${absoluteUrl('/')}`,
		'',
		'## High-value pages',
		`- ${absoluteUrl('/strategic-work/')}`,
		`- ${absoluteUrl('/writing/')}`,
		`- ${absoluteUrl('/courses/')}`,
		`- ${absoluteUrl('/courses/capture-101/')}`,
		`- ${absoluteUrl('/courses/capture-201/')}`,
		`- ${absoluteUrl('/courses/proposals-101/')}`,
		`- ${absoluteUrl('/courses/proposals-201/')}`,
		`- ${absoluteUrl('/courses/growth-strategy/')}`,
		`- ${absoluteUrl('/courses/execute-growth-plan/')}`,
		`- ${absoluteUrl('/courses/discovery-account-campaigns/')}`,
		`- ${absoluteUrl('/courses/solution-shaping-adoption/')}`,
		`- ${absoluteUrl('/courses/run-growth-system/')}`,
		`- ${absoluteUrl('/courses/governed-agentic-systems-101/')}`,
		`- ${absoluteUrl('/profile/')}`,
		`- ${absoluteUrl('/capabilities/')}`,
		`- ${absoluteUrl('/tools/defense-budget-intelligence/')}`,
		`- ${absoluteUrl('/events/')}`,
		`- ${absoluteUrl('/opportunities/')}`,
		'',
		'## Feeds and crawl assets',
		`- Sitemap: ${absoluteUrl('/sitemap-index.xml')}`,
		`- RSS: ${absoluteUrl('/rss.xml')}`,
		`- Agent manifest: ${absoluteUrl('/agents.json')}`,
		`- Course manifest: ${absoluteUrl('/courses/manifest.json')}`,
		`- Course surface map: ${absoluteUrl('/courses/agent.json')}`,
		`- Writing manifest: ${absoluteUrl('/writing/manifest.json')}`,
		`- Changes stream: ${absoluteUrl('/changes.jsonl')}`,
		`- Integrity: ${absoluteUrl('/integrity.json')}`,
		`- Agent priority: ${absoluteUrl('/agent-priority.json')}`,
		`- Full map: ${absoluteUrl('/llms-full.txt')}`,
		'',
		'## Notes',
		'- Primary authored content is under /writing/.',
		'- Free instructional courses are under /courses/. Each released course provides MP4, WebVTT, plain-text, Markdown, and structured JSON transcripts plus source notes.',
		'- Some operational pages may be noindex by design while still publicly accessible.',
	].join('\n');

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
