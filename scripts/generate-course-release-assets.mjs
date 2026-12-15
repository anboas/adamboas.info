import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const artifactRootCandidates = [
	process.env.COURSE_ARTIFACT_ROOT,
	path.resolve(repoRoot, '..'),
	path.resolve(repoRoot, '..', '..'),
].filter(Boolean);
const artifactRoot = artifactRootCandidates.find((candidate) => fs.existsSync(path.join(candidate, 'artifacts')));

if (!artifactRoot) {
	throw new Error('Course artifact root not found. Set COURSE_ARTIFACT_ROOT to the workspace root.');
}

const sharedSource = path.join(artifactRoot, 'artifacts/proposals-101-animated/src');

const releases = [
	{
		id: 'C101',
		slug: 'capture-101',
		title: 'Capture 101: Qualify & Position',
		data: path.join(sharedSource, 'capture101Data.ts'),
		durations: path.join(sharedSource, 'capture101Durations.ts'),
		video: path.join(artifactRoot, 'artifacts/capture-101/output/Capture-101-Web.mp4'),
		captions: path.join(artifactRoot, 'artifacts/capture-101/output/Capture-101.vtt'),
		sourceNotes: path.join(artifactRoot, 'artifacts/capture-101/output/SOURCE-NOTES.md'),
		chapterStarts: [101, 102, 106, 111, 113],
		chapterTitles: [
			'Decide what deserves pursuit',
			'Recognize the opportunity',
			'Build the evidence base',
			'Make the qualification decision',
			'Applied capstone',
		],
		captionFixes: [
			['instruction to bitters', 'instruction to bidders'],
			['dew point', 'due point'],
			['recommend advanced conditional advance', 'recommend advance, conditional advance'],
		],
	},
	{
		id: 'C201',
		slug: 'capture-201',
		title: 'Capture 201: Lead the Pursuit',
		data: path.join(sharedSource, 'captureData.ts'),
		durations: path.join(sharedSource, 'captureDurations.ts'),
		video: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Capture-201-Web.mp4'),
		captions: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Capture-201.vtt'),
		sourceNotes: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Capture-201-SOURCE-NOTES.md'),
		chapterStarts: [201, 203, 208, 215, 219],
		chapterTitles: [
			'Lead a qualified pursuit',
			'Challenge the position',
			'Compete against a capable rival',
			'Invest and transfer',
			'Applied capstone',
		],
		captionFixes: [
			['not as average scores', 'not as averaged scores'],
			['work share', 'workshare'],
		],
	},
	{
		id: 'P201',
		slug: 'proposals-201',
		title: 'Proposals 201: Write, Review & Recover',
		data: path.join(sharedSource, 'proposal201Data.ts'),
		durations: path.join(sharedSource, 'proposal201Durations.ts'),
		video: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Proposals-201-Web.mp4'),
		captions: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Proposals-201.vtt'),
		sourceNotes: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Proposals-201-SOURCE-NOTES.md'),
		chapterStarts: [301, 303, 308, 313, 320],
		chapterTitles: [
			'Turn strategy into an evaluable offer',
			'Plan and build the answer',
			'Apply the five writing passes',
			'Review, recover, and release',
			'Applied capstone',
		],
		captionFixes: [
			['right, review, and recover', 'write, review, and recover'],
			['Proposals 101 explain the', 'Proposals 101 explained the'],
			['polished pros', 'polished prose'],
			['first past tests', 'first pass tests'],
			['this past correcting', 'this pass correcting'],
			['Distinguished past fact', 'Distinguish past fact'],
			['stopping it frustration', 'stopping at frustration'],
			['Reconcil the brief', 'Reconcile the brief'],
		],
	},
	{
		id: 'GSTR',
		slug: 'growth-strategy',
		title: 'Growth Strategy: Choose Where to Place the Bet',
		data: path.join(sharedSource, 'growthStrategyData.ts'),
		durations: path.join(sharedSource, 'growthStrategyDurations.ts'),
		video: path.join(artifactRoot, 'artifacts/growth-strategy/output/Growth-Strategy-Web.mp4'),
		captions: path.join(artifactRoot, 'artifacts/growth-strategy/output/Growth-Strategy.vtt'),
		sourceNotes: path.join(artifactRoot, 'artifacts/growth-strategy/output/SOURCE-NOTES.md'),
		chapterStarts: [401, 403, 407, 413, 417],
		chapterTitles: [
			'Turn ambition into resource choices',
			'Build a defensible growth thesis',
			'Choose and sequence the portfolio',
			'Govern the choices',
			'Applied capstone',
		],
		captionFixes: [
			['test should proceed concentrated investment', 'test should precede concentrated investment'],
			['organizational positions separately', 'organizational position separately'],
			['absence of a buyer, root, or urgent problem', 'absence of a buyer, route, or urgent problem'],
			['strategic beds through evidence gates', 'strategic bets through evidence gates'],
			['bound emission data adoption test', 'bound a mission-data adoption test'],
			['occupy an executed position', 'occupy an adjacent position'],
			['narrow, sequence, ad capacity', 'narrow, sequence, add capacity'],
			['reallicates resources', 'reallocates resources'],
			['All three requests the same solution architect', 'All three require the same solution architect'],
			['into own work, capacity', 'into owned work, capacity'],
		],
	},
	{
		id: 'GEXEC',
		slug: 'execute-growth-plan',
		title: 'Execute the Growth Plan',
		data: path.join(sharedSource, 'growthExecutionData.ts'),
		durations: path.join(sharedSource, 'growthExecutionDurations.ts'),
		video: path.join(artifactRoot, 'artifacts/growth-execution/output/Execute-the-Growth-Plan-Web.mp4'),
		captions: path.join(artifactRoot, 'artifacts/growth-execution/output/Execute-the-Growth-Plan.vtt'),
		sourceNotes: path.join(artifactRoot, 'artifacts/growth-execution/output/SOURCE-NOTES.md'),
		chapterStarts: [501, 503, 508, 513, 517],
		chapterTitles: [
			'Turn strategy into accepted work',
			'Turn priorities into operating work',
			'Coordinate work across boundaries',
			'Review, correct, and learn',
			'Applied capstone',
		],
		captionFixes: [],
	},
	{
		id: 'ACCT',
		slug: 'discovery-account-campaigns',
		title: 'Discovery & Account Campaigns: Turn Access Into Evidence',
		data: path.join(sharedSource, 'accountCampaignData.ts'),
		durations: path.join(sharedSource, 'accountCampaignDurations.ts'),
		video: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Discovery-and-Account-Campaigns-Web.mp4'),
		captions: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Discovery-and-Account-Campaigns.vtt'),
		sourceNotes: path.join(
			artifactRoot,
			'artifacts/proposals-101-animated/docs/discovery-account-campaigns-source-notes.md',
		),
		chapterStarts: [601, 603, 608, 615, 617],
		chapterTitles: [
			'Turn access into evidence',
			'Understand the customer work',
			'Map the account and sequence learning',
			'Decide and transfer',
			'Applied capstone',
		],
		captionFixes: [],
	},
	{
		id: 'SOLN',
		slug: 'solution-shaping-adoption',
		title: 'Solution Shaping & Adoption: Build the Path to Mission Use',
		data: path.join(sharedSource, 'solutionAdoptionData.ts'),
		durations: path.join(sharedSource, 'solutionAdoptionDurations.ts'),
		video: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Solution-Shaping-and-Adoption-Web.mp4'),
		captions: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Solution-Shaping-and-Adoption.vtt'),
		sourceNotes: path.join(
			artifactRoot,
			'artifacts/proposals-101-animated/output/Solution-Shaping-and-Adoption-SOURCE-NOTES.md',
		),
		chapterStarts: [701, 703, 708, 714, 717],
		chapterTitles: [
			'Trace the solution from ideal to actual',
			'Build and constrain the ideal',
			'Compare, own, and adopt the lineage',
			'Review and decide',
			'Applied capstone',
		],
		captionFixes: [
			['apply evidence policy', 'apply evidenced policy'],
			['recovery pads', 'recovery paths'],
		],
	},
	{
		id: 'OPS',
		slug: 'run-growth-system',
		title: 'Run the Growth System',
		data: path.join(sharedSource, 'growthOperationsData.ts'),
		durations: path.join(sharedSource, 'growthOperationsDurations.ts'),
		video: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Run-the-Growth-System-Web.mp4'),
		captions: path.join(artifactRoot, 'artifacts/proposals-101-animated/output/Run-the-Growth-System.vtt'),
		sourceNotes: path.join(
			artifactRoot,
			'artifacts/proposals-101-animated/output/Run-the-Growth-System-SOURCE-NOTES.md',
		),
		chapterStarts: [801, 803, 808, 813, 817],
		chapterTitles: [
			'Make the portfolio inspectable',
			'Make status evidence-backed',
			'Operate capacity and exceptions',
			'Preserve lineage and learning',
			'Applied capstone',
		],
		captionFixes: [],
	},
	{
		id: 'A101',
		slug: 'governed-agentic-systems-101',
		title: 'Governed Agentic Systems 101: Authority, Evidence & Acceptance',
		data: path.join(sharedSource, 'agenticSystemsData.ts'),
		durations: path.join(sharedSource, 'agenticSystemsDurations.ts'),
		video: path.join(
			artifactRoot,
			'artifacts/governed-agentic-systems-101/output/Governed-Agentic-Systems-101-Web.mp4',
		),
		captions: path.join(artifactRoot, 'artifacts/governed-agentic-systems-101/output/Governed-Agentic-Systems-101.vtt'),
		sourceNotes: path.join(artifactRoot, 'artifacts/governed-agentic-systems-101/output/SOURCE-NOTES.md'),
		chapterStarts: [901, 906, 911, 916, 922],
		chapterTitles: [
			'Employment before automation',
			'Define governed work',
			'Preserve authority and bound action',
			'Prove, supervise, and recover',
			'Earn capacity',
		],
		captionFixes: [],
		audioBitrate: '64k',
		audioFilter: 'alimiter=limit=0.58:attack=5:release=50:level=false',
		posterSecond: 10,
	},
];

function ensureFile(filePath) {
	if (!fs.existsSync(filePath)) throw new Error(`Missing release input: ${filePath}`);
}

function parseDurations(filePath) {
	const source = fs.readFileSync(filePath, 'utf8');
	return Object.fromEntries(
		[...source.matchAll(/["']?(\d+)["']?\s*:\s*([\d.]+)/g)].map((match) => [Number(match[1]), Number(match[2])]),
	);
}

function quotedField(block, field) {
	const match = block.match(new RegExp(`\\b${field}:\\s*(['\\x60])([\\s\\S]*?)\\1`));
	return match?.[2] ?? '';
}

function parseScenes(dataPath, durationsPath) {
	const source = fs.readFileSync(dataPath, 'utf8');
	const durations = parseDurations(durationsPath);
	const markers = [...source.matchAll(/\bid:\s*(\d+)\s*,/g)].map((match) => ({
		id: Number(match[1]),
		index: match.index,
	}));
	let startSeconds = 0;

	return markers.map((marker, index) => {
		const block = source.slice(marker.index, markers[index + 1]?.index ?? source.length);
		const duration = durations[marker.id];
		if (!duration) throw new Error(`Missing duration for scene ${marker.id} in ${durationsPath}`);
		const hold = Number(block.match(/\bhold:\s*([\d.]+)/)?.[1] ?? 0);
		const frameDuration = Math.ceil((duration + hold + 0.75) * 30) / 30;
		const scene = {
			id: marker.id,
			index: index + 1,
			title: quotedField(block, 'title'),
			eyebrow: quotedField(block, 'eyebrow'),
			start_seconds: Number(startSeconds.toFixed(3)),
			end_seconds: Number((startSeconds + frameDuration).toFixed(3)),
			duration_seconds: Number(frameDuration.toFixed(3)),
			text: quotedField(block, 'script').replace(/\s+/g, ' ').trim(),
		};
		startSeconds += frameDuration;
		return scene;
	});
}

function timestamp(seconds) {
	const rounded = Math.floor(seconds);
	const hours = Math.floor(rounded / 3600);
	const minutes = Math.floor((rounded % 3600) / 60);
	const secs = rounded % 60;
	return hours
		? `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
		: `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function correctedCaptions(sourcePath, fixes) {
	let captions = fs.readFileSync(sourcePath, 'utf8');
	for (const [from, to] of fixes) captions = captions.replaceAll(from, to);
	return captions;
}

function parseVtt(vtt) {
	const blocks = vtt
		.trim()
		.split(/\r?\n\r?\n/)
		.slice(1);
	return blocks
		.map((block) => {
			const lines = block.split(/\r?\n/).filter(Boolean);
			if (/^\d+$/.test(lines[0] ?? '')) lines.shift();
			const timing = lines.shift()?.match(/(\d{2}):(\d{2}):(\d{2})\.(\d{3}) --> (\d{2}):(\d{2}):(\d{2})\.(\d{3})/);
			if (!timing) return null;
			const toSeconds = (offset) =>
				Number(timing[offset]) * 3600 +
				Number(timing[offset + 1]) * 60 +
				Number(timing[offset + 2]) +
				Number(timing[offset + 3]) / 1000;
			return {
				start_seconds: toSeconds(1),
				end_seconds: toSeconds(5),
				text: lines
					.join(' ')
					.replace(/<[^>]+>/g, '')
					.replace(/\s+/g, ' ')
					.trim(),
			};
		})
		.filter(Boolean);
}

function writeTranscript(release, scenes, chapters, destination) {
	const duration = scenes.at(-1)?.end_seconds ?? 0;
	const fullText = scenes.map((scene) => scene.text).join('\n\n');
	const transcript = {
		schema_version: '1.0',
		course_id: release.id,
		slug: release.slug,
		title: release.title,
		language: 'en-US',
		duration_seconds: duration,
		transcript_basis: 'Final approved narration script, aligned to the released video timeline.',
		captions_path: `/media/courses/${release.slug}/course.vtt`,
		chapters,
		scenes,
		full_text: fullText,
	};

	fs.writeFileSync(path.join(destination, 'transcript.json'), `${JSON.stringify(transcript, null, 2)}\n`);
	fs.writeFileSync(path.join(destination, 'transcript.txt'), `${release.title}\n\n${fullText}\n`);
	fs.writeFileSync(
		path.join(destination, 'transcript.md'),
		[
			`# ${release.title}`,
			'',
			`**Duration:** ${timestamp(duration)}`,
			'**Language:** English (United States)',
			'**Basis:** Final approved narration script aligned to the released video timeline.',
			'',
			...scenes.flatMap((scene) => [`## ${timestamp(scene.start_seconds)} · ${scene.title}`, '', scene.text, '']),
		].join('\n'),
	);
}

const selectedReleases = process.env.COURSE_RELEASE_SLUG
	? releases.filter((release) => release.slug === process.env.COURSE_RELEASE_SLUG)
	: releases;

if (process.env.COURSE_RELEASE_SLUG && selectedReleases.length === 0) {
	throw new Error(`Unknown COURSE_RELEASE_SLUG: ${process.env.COURSE_RELEASE_SLUG}`);
}

for (const release of selectedReleases) {
	for (const filePath of [release.data, release.durations, release.video, release.captions, release.sourceNotes]) {
		ensureFile(filePath);
	}

	const scenes = parseScenes(release.data, release.durations);
	const chapters = release.chapterStarts.map((sceneId, index) => {
		const scene = scenes.find((candidate) => candidate.id === sceneId);
		if (!scene) throw new Error(`Missing chapter scene ${sceneId} for ${release.slug}`);
		return {
			index: index + 1,
			title: release.chapterTitles[index],
			start_seconds: scene.start_seconds,
			start_time: timestamp(scene.start_seconds),
		};
	});

	const mediaDestination = path.join(repoRoot, 'public/media/courses', release.slug);
	const fileDestination = path.join(repoRoot, 'public/files/courses', release.slug);
	fs.mkdirSync(mediaDestination, { recursive: true });
	fs.mkdirSync(fileDestination, { recursive: true });

	const releasedVideo = path.join(mediaDestination, 'course.mp4');
	if (release.audioBitrate) {
		execFileSync('ffmpeg', [
			'-hide_banner',
			'-loglevel',
			'error',
			'-y',
			'-i',
			release.video,
			'-map',
			'0:v:0',
			'-map',
			'0:a:0',
			'-c:v',
			'copy',
			...(release.audioFilter ? ['-af', release.audioFilter] : []),
			'-c:a',
			'aac',
			'-b:a',
			release.audioBitrate,
			'-ar',
			'48000',
			'-ac',
			'2',
			'-movflags',
			'+faststart',
			releasedVideo,
		]);
	} else {
		fs.copyFileSync(release.video, releasedVideo);
	}
	fs.writeFileSync(
		path.join(mediaDestination, 'course.vtt'),
		correctedCaptions(release.captions, release.captionFixes),
	);
	fs.copyFileSync(release.sourceNotes, path.join(fileDestination, 'source-notes.md'));
	writeTranscript(release, scenes, chapters, fileDestination);

	const posterPath = path.join(mediaDestination, 'poster.png');
	execFileSync('ffmpeg', [
		'-hide_banner',
		'-loglevel',
		'error',
		'-y',
		'-ss',
		String(release.posterSecond ?? 3),
		'-i',
		release.video,
		'-frames:v',
		'1',
		'-vf',
		'scale=1280:-2',
		posterPath,
	]);

	console.log(`${release.slug}: ${scenes.length} scenes, ${timestamp(scenes.at(-1)?.end_seconds ?? 0)}`);
}

const proposals101 = {
	id: 'P101',
	slug: 'proposals-101',
	title: 'Proposals 101: Competitive Edition',
	chapters: [
		{ index: 1, title: 'Foundation', start_seconds: 0, start_time: '00:00' },
		{ index: 2, title: 'Qualify and capture', start_seconds: 164, start_time: '02:44' },
		{ index: 3, title: 'Plan and write for scoring', start_seconds: 545, start_time: '09:05' },
		{ index: 4, title: 'Review, recover, and learn', start_seconds: 850, start_time: '14:10' },
		{ index: 5, title: 'Applied capstone', start_seconds: 1174, start_time: '19:34' },
	],
};
const proposals101Media = path.join(repoRoot, 'public/media/courses/proposals-101');
const proposals101Files = path.join(repoRoot, 'public/files/courses/proposals-101');
const proposals101Vtt = fs.readFileSync(path.join(proposals101Media, 'proposals-101-competitive.vtt'), 'utf8');
const proposals101Segments = parseVtt(proposals101Vtt);
const proposals101FullText = proposals101Segments.map((segment) => segment.text).join(' ');
const proposals101Duration = proposals101Segments.at(-1)?.end_seconds ?? 0;
const proposals101Transcript = {
	schema_version: '1.0',
	course_id: proposals101.id,
	slug: proposals101.slug,
	title: proposals101.title,
	language: 'en-US',
	duration_seconds: proposals101Duration,
	transcript_basis: 'Authored WebVTT captions aligned to the released video.',
	captions_path: '/media/courses/proposals-101/proposals-101-competitive.vtt',
	chapters: proposals101.chapters,
	segments: proposals101Segments,
	full_text: proposals101FullText,
};
fs.writeFileSync(
	path.join(proposals101Files, 'transcript.json'),
	`${JSON.stringify(proposals101Transcript, null, 2)}\n`,
);
fs.writeFileSync(path.join(proposals101Files, 'transcript.txt'), `${proposals101.title}\n\n${proposals101FullText}\n`);
fs.writeFileSync(
	path.join(proposals101Files, 'transcript.md'),
	[
		`# ${proposals101.title}`,
		'',
		`**Duration:** ${timestamp(proposals101Duration)}`,
		'**Language:** English (United States)',
		'**Basis:** Authored WebVTT captions aligned to the released video.',
		'',
		proposals101FullText,
		'',
	].join('\n'),
);
console.log(`proposals-101: ${proposals101Segments.length} caption segments, ${timestamp(proposals101Duration)}`);
