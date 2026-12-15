import type { APIRoute } from 'astro';
import { absoluteUrl } from '../../config/site';

export const prerender = true;

export const GET: APIRoute = () => {
	const schema = {
		$schema: 'https://json-schema.org/draft/2020-12/schema',
		$id: absoluteUrl('/schemas/course-manifest.schema.json'),
		title: 'Adam Boas Course Manifest',
		type: 'object',
		required: ['schema_version', 'canonical', 'count', 'available_count', 'courses'],
		properties: {
			schema_version: { type: 'string', const: '1.0' },
			generated_at: { type: 'string', format: 'date-time' },
			canonical: { type: 'string', format: 'uri' },
			agent_surface: { type: 'string', format: 'uri' },
			count: { type: 'integer', minimum: 0 },
			available_count: { type: 'integer', minimum: 0 },
			courses: {
				type: 'array',
				items: {
					type: 'object',
					required: [
						'id',
						'slug',
						'title',
						'availability',
						'summary',
						'learner_decision',
						'inspectable_result',
						'lessons',
					],
					properties: {
						id: { type: 'string' },
						slug: { type: 'string' },
						title: { type: 'string' },
						availability: { enum: ['available', 'in-development', 'planned'] },
						summary: { type: 'string' },
						learner_decision: { type: 'string' },
						inspectable_result: { type: 'string' },
						lessons: { type: 'array', items: { type: 'string' } },
						url: { type: ['string', 'null'], format: 'uri' },
						agent_url: { type: ['string', 'null'], format: 'uri' },
						resources: {
							anyOf: [
								{ type: 'null' },
								{
									type: 'object',
									required: [
										'video',
										'captions_webvtt',
										'transcript_text',
										'transcript_markdown',
										'transcript_json',
										'source_notes',
									],
									properties: {
										video: { type: 'string', format: 'uri' },
										captions_webvtt: { type: 'string', format: 'uri' },
										transcript_text: { type: 'string', format: 'uri' },
										transcript_markdown: { type: 'string', format: 'uri' },
										transcript_json: { type: 'string', format: 'uri' },
										source_notes: { type: 'string', format: 'uri' },
									},
								},
							],
						},
					},
				},
			},
		},
	};

	return new Response(JSON.stringify(schema, null, 2), {
		headers: { 'Content-Type': 'application/schema+json; charset=utf-8' },
	});
};
