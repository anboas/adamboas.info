import type { APIRoute } from 'astro';
import { absoluteUrl } from '../../config/site';

export const prerender = true;

export const GET: APIRoute = () => {
	const timedText = {
		type: 'object',
		required: ['start_seconds', 'end_seconds', 'text'],
		properties: {
			start_seconds: { type: 'number', minimum: 0 },
			end_seconds: { type: 'number', minimum: 0 },
			text: { type: 'string', minLength: 1 },
		},
	};
	const schema = {
		$schema: 'https://json-schema.org/draft/2020-12/schema',
		$id: absoluteUrl('/schemas/course-transcript.schema.json'),
		title: 'Adam Boas Structured Course Transcript',
		type: 'object',
		required: [
			'schema_version',
			'course_id',
			'slug',
			'title',
			'language',
			'duration_seconds',
			'transcript_basis',
			'captions_path',
			'chapters',
			'full_text',
		],
		properties: {
			schema_version: { type: 'string', const: '1.0' },
			course_id: { type: 'string' },
			slug: { type: 'string' },
			title: { type: 'string' },
			language: { type: 'string' },
			duration_seconds: { type: 'number', minimum: 0 },
			transcript_basis: { type: 'string' },
			captions_path: { type: 'string' },
			chapters: {
				type: 'array',
				items: {
					type: 'object',
					required: ['index', 'title', 'start_seconds', 'start_time'],
					properties: {
						index: { type: 'integer', minimum: 1 },
						title: { type: 'string' },
						start_seconds: { type: 'number', minimum: 0 },
						start_time: { type: 'string' },
					},
				},
			},
			scenes: {
				type: 'array',
				items: {
					allOf: [
						timedText,
						{
							required: ['id', 'index', 'title', 'duration_seconds'],
							properties: {
								id: { type: ['integer', 'string'] },
								index: { type: 'integer', minimum: 1 },
								title: { type: 'string' },
								duration_seconds: { type: 'number', minimum: 0 },
							},
						},
					],
				},
			},
			segments: { type: 'array', items: timedText },
			full_text: { type: 'string', minLength: 1 },
		},
		anyOf: [{ required: ['scenes'] }, { required: ['segments'] }],
	};

	return new Response(JSON.stringify(schema, null, 2), {
		headers: { 'Content-Type': 'application/schema+json; charset=utf-8' },
	});
};
