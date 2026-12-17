import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { absoluteUrl } from '../../config/site';
import { resolveMediaUrl } from '../../utils/mediaUrl';
import { getWritingAudioTracks } from '../../utils/writingAudio';

export const prerender = true;

function isoDate(value: Date | undefined | null) {
	if (!value) return null;
	if (Number.isNaN(value.getTime())) return null;
	return value.toISOString();
}

function audioMetadata(data: Parameters<typeof getWritingAudioTracks>[0]) {
	const tracks = getWritingAudioTracks(data);
	const first = tracks[0];
	const mediaUrl = (path: string) => absoluteUrl(resolveMediaUrl(path));
	return {
		has_audio: tracks.length > 0,
		audio_url: first ? mediaUrl(first.path) : null,
		has_podcast: tracks.some((track) => track.kind === 'podcast'),
		has_author_narration: tracks.some((track) => track.kind === 'author-narration'),
		has_synchronized_author_narration: Boolean(data.narrationPath && data.narrationCuesPath),
		has_sentence_synchronized_author_narration: Boolean(data.narrationPath && data.narrationCuesPath),
		author_narration_sync_granularity: data.narrationPath && data.narrationCuesPath ? 'sentence' : null,
		podcast_url: data.podcastPath ? mediaUrl(data.podcastPath) : null,
		author_narration_url: data.narrationPath ? mediaUrl(data.narrationPath) : null,
		author_narration_cues_url: data.narrationCuesPath ? absoluteUrl(data.narrationCuesPath) : null,
		audio_tracks: tracks.map((track) => ({
			kind: track.kind,
			label: track.label,
			description: track.description,
			url: mediaUrl(track.path),
			duration_seconds: track.durationSeconds ?? null,
			voice: track.voice ?? null,
			cues_url: track.cuesPath ? absoluteUrl(track.cuesPath) : null,
			sync_granularity: track.cuesPath ? 'sentence' : null,
		})),
	};
}

export const GET: APIRoute = async () => {
	const writing = (await getCollection('writing'))
		.filter((w) => w.data.status === 'published')
		.map((w) => {
			const slug = w.id.split('/').pop() ?? w.id;
			return {
				id: slug,
				type: w.data.type,
				title: w.data.title,
				summary: w.data.summary,
				tags: w.data.tags ?? [],
				published_at: isoDate(w.data.date),
				updated_at: isoDate(w.data.updatedDate),
				url: absoluteUrl(`/writing/${slug}/`),
				og_image: absoluteUrl(`/og/writing/${slug}.png`),
				...audioMetadata(w.data),
				pdf_url: w.data.pdfPath ? absoluteUrl(w.data.pdfPath) : null,
			};
		});

	const papers = (await getCollection('papers'))
		.filter((p) => p.data.status === 'published')
		.map((p) => ({
			id: p.id,
			type: 'paper',
			title: p.data.title,
			summary: p.data.description,
			tags: p.data.tags ?? [],
			published_at: isoDate(p.data.date),
			updated_at: isoDate(p.data.updatedDate),
			url: absoluteUrl(`/writing/${p.id}/`),
			og_image: absoluteUrl(`/og/writing/${p.id}.png`),
			...audioMetadata(p.data),
			pdf_url: p.data.pdfPath ? absoluteUrl(p.data.pdfPath) : null,
		}));

	const entries = [...writing, ...papers].sort((a, b) => {
		const aa = a.published_at ? new Date(a.published_at).valueOf() : 0;
		const bb = b.published_at ? new Date(b.published_at).valueOf() : 0;
		return bb - aa;
	});

	const payload = {
		schema_version: '1.5',
		generated_at: new Date().toISOString(),
		count: entries.length,
		entries,
	};

	return new Response(JSON.stringify(payload, null, 2), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=300, s-maxage=300',
		},
	});
};
