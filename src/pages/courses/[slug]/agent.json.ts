import type { APIRoute, GetStaticPaths } from 'astro';
import { courses, type CourseRecord } from '../../../data/courses';
import { serializeCourse } from '../../../utils/courseManifest';

export const prerender = true;

export const getStaticPaths: GetStaticPaths = () =>
	courses
		.filter((course) => course.availability === 'available' && course.publicPath && course.resources)
		.map((course) => ({ params: { slug: course.slug }, props: { course } }));

export const GET: APIRoute = ({ props }) => {
	const course = props.course as CourseRecord;
	return new Response(JSON.stringify({ schema_version: '1.0', course: serializeCourse(course) }, null, 2), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=300, s-maxage=300',
		},
	});
};
