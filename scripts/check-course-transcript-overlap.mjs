import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('public/files/courses');
const SHINGLE_SIZE = 10;
const WARN_THRESHOLD = 0.035;
const FAIL_THRESHOLD = 0.08;

const normalize = (text) =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9\s]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();

const shingles = (text) => {
	const words = normalize(text).split(' ').filter(Boolean);
	const result = new Set();
	for (let index = 0; index <= words.length - SHINGLE_SIZE; index += 1) {
		result.add(words.slice(index, index + SHINGLE_SIZE).join(' '));
	}
	return result;
};

const courseDirs = (await readdir(ROOT, { withFileTypes: true }))
	.filter((entry) => entry.isDirectory())
	.map((entry) => entry.name)
	.sort();

const courses = [];
for (const slug of courseDirs) {
	const transcriptPath = path.join(ROOT, slug, 'transcript.json');
	try {
		const transcript = JSON.parse(await readFile(transcriptPath, 'utf8'));
		courses.push({ slug, title: transcript.title, shingles: shingles(transcript.full_text) });
	} catch (error) {
		if (error.code !== 'ENOENT') throw error;
	}
}

let failed = false;
console.log(`Course transcript overlap audit (${SHINGLE_SIZE}-word shingles)`);
for (let left = 0; left < courses.length; left += 1) {
	for (let right = left + 1; right < courses.length; right += 1) {
		const a = courses[left];
		const b = courses[right];
		const common = [...a.shingles].filter((item) => b.shingles.has(item)).length;
		const denominator = Math.min(a.shingles.size, b.shingles.size) || 1;
		const ratio = common / denominator;
		const status = ratio >= FAIL_THRESHOLD ? 'FAIL' : ratio >= WARN_THRESHOLD ? 'WARN' : 'PASS';
		console.log(`${status} ${a.slug} ↔ ${b.slug}: ${(ratio * 100).toFixed(2)}% (${common} shared)`);
		if (ratio >= FAIL_THRESHOLD) failed = true;
	}
}

if (failed) {
	console.error(`Transcript overlap exceeded the ${(FAIL_THRESHOLD * 100).toFixed(0)}% release threshold.`);
	process.exit(1);
}
