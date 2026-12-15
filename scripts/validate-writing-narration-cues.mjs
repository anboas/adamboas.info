import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const contentRoots = [path.join('src', 'content', 'papers'), path.join('src', 'content', 'writing')];
const errors = [];
let cueFileCount = 0;
let cueCount = 0;
let sentenceCueCount = 0;

function walk(directory) {
	if (!fs.existsSync(directory)) return [];
	return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
		const entryPath = path.join(directory, entry.name);
		if (entry.isDirectory()) return walk(entryPath);
		return entry.isFile() && entry.name.endsWith('.md') ? [entryPath] : [];
	});
}

for (const file of contentRoots.flatMap(walk)) {
	const data = matter(fs.readFileSync(file, 'utf8')).data ?? {};
	const cuesPath = data.narrationCuesPath;
	if (cuesPath === undefined) continue;
	if (!data.narrationPath) {
		errors.push(`${file}: narrationCuesPath requires narrationPath`);
		continue;
	}
	if (typeof cuesPath !== 'string' || !/^\/narration\/writing\/[a-z0-9][a-z0-9._-]*\.json$/.test(cuesPath)) {
		errors.push(`${file}: narrationCuesPath must be a root-relative JSON path under /narration/writing/`);
		continue;
	}

	const publicPath = path.join('public', cuesPath.slice(1));
	if (!fs.existsSync(publicPath)) {
		errors.push(`${file}: narration cue file is missing: ${publicPath}`);
		continue;
	}

	let payload;
	try {
		payload = JSON.parse(fs.readFileSync(publicPath, 'utf8'));
	} catch (error) {
		errors.push(`${publicPath}: invalid JSON (${error.message})`);
		continue;
	}

	cueFileCount += 1;
	if (payload.schema_version !== '2.0') errors.push(`${publicPath}: schema_version must be 2.0`);
	if (payload.audio_path !== data.narrationPath) {
		errors.push(`${publicPath}: audio_path must match ${file} narrationPath`);
	}
	if (
		typeof payload.duration_seconds !== 'number' ||
		Math.abs(payload.duration_seconds - data.narrationDurationSeconds) > 0.05
	) {
		errors.push(`${publicPath}: duration_seconds must match narrationDurationSeconds`);
	}
	if (!Array.isArray(payload.cues) || payload.cues.length === 0) {
		errors.push(`${publicPath}: cues must be a non-empty array`);
		continue;
	}

	const slug = path.basename(file, '.md');
	const generatedHtmlPath = path.join('src', 'generated', 'papers', `${slug}.html`);
	const sourceText = fs.existsSync(generatedHtmlPath)
		? fs.readFileSync(generatedHtmlPath, 'utf8')
		: fs.readFileSync(file, 'utf8');
	const seenIds = new Set();
	let previousEnd = 0;
	for (const [index, cue] of payload.cues.entries()) {
		cueCount += 1;
		const prefix = `${publicPath}: cue ${index + 1}`;
		if (!Number.isFinite(cue.start) || !Number.isFinite(cue.end) || cue.start < 0 || cue.end <= cue.start) {
			errors.push(`${prefix} must have finite, increasing start/end values`);
			continue;
		}
		if (index === 0 && cue.start !== 0) errors.push(`${prefix} must begin at 0 seconds`);
		if (index > 0 && Math.abs(cue.start - previousEnd) > 0.02) {
			errors.push(`${prefix} must begin where the prior cue ends`);
		}
		previousEnd = cue.end;
		if (typeof cue.section_id !== 'string' || !cue.section_id) {
			errors.push(`${prefix} requires section_id`);
		} else {
			if (seenIds.has(cue.section_id)) errors.push(`${prefix} duplicates section_id ${cue.section_id}`);
			seenIds.add(cue.section_id);
			const escaped = cue.section_id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			if (!new RegExp(`id=["']${escaped}["']`).test(sourceText)) {
				errors.push(`${prefix} targets missing section id ${cue.section_id}`);
			}
		}
		if (typeof cue.label !== 'string' || !cue.label.trim()) errors.push(`${prefix} requires a label`);
	}
	if (Math.abs(previousEnd - payload.duration_seconds) > 0.05) {
		errors.push(`${publicPath}: final cue must end at duration_seconds`);
	}

	if (!Array.isArray(payload.sentences) || payload.sentences.length === 0) {
		errors.push(`${publicPath}: sentences must be a non-empty array`);
		continue;
	}
	const sectionById = new Map(payload.cues.map((cue) => [cue.section_id, cue]));
	let previousSentenceStart = -1;
	let previousSentenceEnd = -1;
	for (const [index, sentence] of payload.sentences.entries()) {
		sentenceCueCount += 1;
		const prefix = `${publicPath}: sentence ${index + 1}`;
		if (
			!Number.isFinite(sentence.start) ||
			!Number.isFinite(sentence.end) ||
			sentence.start < 0 ||
			sentence.end <= sentence.start ||
			sentence.end > payload.duration_seconds + 0.05
		) {
			errors.push(`${prefix} must have finite, increasing start/end values within the narration duration`);
			continue;
		}
		if (sentence.start <= previousSentenceStart) errors.push(`${prefix} must start after the prior sentence`);
		if (sentence.start < previousSentenceEnd - 0.02) errors.push(`${prefix} must not overlap the prior sentence`);
		previousSentenceStart = sentence.start;
		previousSentenceEnd = sentence.end;
		const section = sectionById.get(sentence.section_id);
		if (!section) {
			errors.push(`${prefix} targets unknown section_id ${sentence.section_id}`);
		} else if (sentence.start < section.start - 0.05 || sentence.end > section.end + 0.05) {
			errors.push(`${prefix} must remain within section ${sentence.section_id}`);
		}
		if (!Number.isInteger(sentence.block_index) || sentence.block_index < 0) {
			errors.push(`${prefix} requires a non-negative integer block_index`);
		}
		if (
			!Number.isInteger(sentence.text_start) ||
			!Number.isInteger(sentence.text_end) ||
			sentence.text_start < 0 ||
			sentence.text_end <= sentence.text_start
		) {
			errors.push(`${prefix} requires increasing integer text_start/text_end values`);
		}
		if (typeof sentence.text !== 'string' || !sentence.text.trim()) {
			errors.push(`${prefix} requires canonical sentence text`);
		} else if (sentence.text.length !== sentence.text_end - sentence.text_start) {
			errors.push(`${prefix} text length must match text_start/text_end`);
		}
	}
}

if (errors.length) {
	console.error(`Writing narration cue validation failed with ${errors.length} error(s):`);
	for (const error of errors) console.error(`- ${error}`);
	process.exit(1);
}

console.log(
	`Writing narration cue validation passed (${cueFileCount} files, ${cueCount} section cues, ${sentenceCueCount} sentence cues).`,
);
