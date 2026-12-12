export type WritingAudioKind = 'podcast' | 'author-narration';

export type WritingAudioTrack = {
	kind: WritingAudioKind;
	path: string;
	durationSeconds?: number;
	cuesPath?: string;
	label: string;
	description: string;
	voice?: string;
};

type WritingAudioData = {
	podcastPath?: string;
	podcastDurationSeconds?: number;
	narrationPath?: string;
	narrationDurationSeconds?: number;
	narrationCuesPath?: string;
};

export function getWritingAudioTracks(data: WritingAudioData): WritingAudioTrack[] {
	const tracks: WritingAudioTrack[] = [];
	if (data.podcastPath) {
		tracks.push({
			kind: 'podcast',
			path: data.podcastPath,
			durationSeconds: data.podcastDurationSeconds,
			label: 'NotebookLM Podcast',
			description: 'AI-generated conversation about this work',
		});
	}
	if (data.narrationPath) {
		tracks.push({
			kind: 'author-narration',
			path: data.narrationPath,
			durationSeconds: data.narrationDurationSeconds,
			cuesPath: data.narrationCuesPath,
			label: 'Narration',
			description: 'Read by Adam Boas',
			voice: 'Adam Boas',
		});
	}
	return tracks;
}

export function formatAudioDuration(durationSeconds?: number) {
	if (!durationSeconds || !Number.isFinite(durationSeconds)) return null;
	const rounded = Math.round(durationSeconds);
	const hours = Math.floor(rounded / 3600);
	const minutes = Math.floor((rounded % 3600) / 60);
	const seconds = rounded % 60;
	return hours > 0
		? `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
		: `${minutes}:${String(seconds).padStart(2, '0')}`;
}
