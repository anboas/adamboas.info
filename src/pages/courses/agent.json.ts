import type { APIRoute } from 'astro';
import { absoluteUrl } from '../../config/site';

export const prerender = true;

export const GET: APIRoute = () => {
	const payload = {
		schema_version: '1.0',
		surface: 'courses',
		canonical: absoluteUrl('/courses/'),
		primary_manifest: absoluteUrl('/courses/manifest.json'),
		schemas: [absoluteUrl('/schemas/course-manifest.schema.json'), absoluteUrl('/schemas/course-transcript.schema.json')],
		formats: {
			course_metadata: 'application/json',
			transcript_structured: 'application/json',
			transcript_plain: 'text/plain',
			transcript_markdown: 'text/markdown',
			captions: 'text/vtt',
		},
		crawl_hints: {
			prefer_manifest_ordering: true,
			prefer_course_agent_endpoint: true,
			prefer_transcript_json_for_segmentation: true,
			prefer_source_notes_for_provenance: true,
		},
	};

	return new Response(JSON.stringify(payload, null, 2), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=300, s-maxage=300',
		},
	});
};
