import { absoluteUrl } from '../config/site';
import { availabilityLabels, courseFunctions, type CourseRecord } from '../data/courses';

function assetUrl(path: string | undefined) {
	return path ? absoluteUrl(path) : null;
}

export function serializeCourse(course: CourseRecord) {
	const courseFunction = courseFunctions.find((candidate) => candidate.id === course.functionId);
	return {
		id: course.id,
		slug: course.slug,
		function: courseFunction
			? { id: courseFunction.id, title: courseFunction.title, description: courseFunction.description }
			: null,
		level: course.level ?? null,
		title: course.title,
		availability: course.availability,
		availability_label: availabilityLabels[course.availability],
		summary: course.summary,
		learner_decision: course.decision,
		inspectable_result: course.workProduct,
		entry_requirement: course.entry,
		lessons: course.lessons,
		chapters: course.chapters ?? [],
		stories: course.stories ?? [],
		principles: course.principles ?? [],
		duration: course.duration ?? null,
		duration_seconds: course.durationSeconds ?? null,
		scene_count: course.sceneCount ?? null,
		published_at: course.publishedAt ?? null,
		url: course.publicPath ? absoluteUrl(course.publicPath) : null,
		agent_url: course.publicPath ? absoluteUrl(`/courses/${course.slug}/agent.json`) : null,
		resources: course.resources
			? {
					video: assetUrl(course.resources.videoPath),
					captions_webvtt: assetUrl(course.resources.captionsPath),
					poster: assetUrl(course.resources.posterPath),
					transcript_text: assetUrl(course.resources.transcriptTextPath),
					transcript_markdown: assetUrl(course.resources.transcriptMarkdownPath),
					transcript_json: assetUrl(course.resources.transcriptJsonPath),
					source_notes: assetUrl(course.resources.sourceNotesPath),
					work_products: (course.resources.workProducts ?? []).map((product) => ({
						title: product.title,
						description: product.description,
						format: product.format,
						url: absoluteUrl(product.path),
					})),
				}
			: null,
		source_posture: {
			method: 'Public doctrine and original AdamBoas.com interpretation',
			practice: 'Explicitly labeled composites and fictional teaching cases',
			excludes: [
				'employer training',
				'live pursuit facts',
				'customer information',
				'restricted competitive information',
				'organization-specific authorities',
			],
		},
	};
}
