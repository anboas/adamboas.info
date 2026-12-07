import type { APIRoute } from 'astro';
import { absoluteUrl } from '../../config/site';
import { courses } from '../../data/courses';
import { serializeCourse } from '../../utils/courseManifest';

export const prerender = true;

export const GET: APIRoute = () => {
	const payload = {
		schema_version: '1.0',
		generated_at: new Date().toISOString(),
		canonical: absoluteUrl('/courses/'),
		agent_surface: absoluteUrl('/courses/agent.json'),
		count: courses.length,
		available_count: courses.filter((course) => course.availability === 'available').length,
		courses: courses.map(serializeCourse),
	};

	return new Response(JSON.stringify(payload, null, 2), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=300, s-maxage=300',
		},
	});
};
