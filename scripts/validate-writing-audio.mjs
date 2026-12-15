import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const contentRoots = [path.join('src', 'content', 'papers'), path.join('src', 'content', 'writing')];
const audioFields = [
	['podcastPath', 'podcastDurationSeconds'],
	['narrationPath', 'narrationDurationSeconds'],
];
const errors = [];
let trackCount = 0;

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
	if (data.audioPath) {
		errors.push(`${file}: legacy audioPath must be migrated to podcastPath or narrationPath`);
	}

	for (const [pathField, durationField] of audioFields) {
		const mediaPath = data[pathField];
		if (mediaPath === undefined) continue;
		trackCount += 1;
		if (typeof mediaPath !== 'string' || !/^\/audio\/writing\/[a-z0-9][a-z0-9._-]*\.m4a$/.test(mediaPath)) {
			errors.push(`${file}: ${pathField} must be a root-relative .m4a path under /audio/writing/`);
			continue;
		}

		const publicPath = path.join('public', mediaPath.slice(1));
		if (!fs.existsSync(publicPath) || fs.statSync(publicPath).size === 0) {
			errors.push(`${file}: ${pathField} points to missing or empty media: ${publicPath}`);
		}

		const duration = data[durationField];
		if (duration !== undefined && (typeof duration !== 'number' || !Number.isFinite(duration) || duration <= 0)) {
			errors.push(`${file}: ${durationField} must be a positive finite number`);
		}
	}
}

if (errors.length) {
	console.error(`Writing audio validation failed with ${errors.length} error(s):`);
	for (const error of errors) console.error(`- ${error}`);
	process.exit(1);
}

console.log(`Writing audio validation passed (${trackCount} content track references).`);
