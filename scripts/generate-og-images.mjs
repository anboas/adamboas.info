import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import matter from 'gray-matter';

const WIDTH = 1200;
const HEIGHT = 630;
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'og');

function resolveBrandKicker() {
	const raw = String(process.env.PUBLIC_SITE_URL || '').trim();
	if (!raw) return 'adamboas.com';
	try {
		return new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`).host;
	} catch {
		return raw.replace(/^https?:\/\//i, '').replace(/\/$/, '') || 'adamboas.com';
	}
}

const BRAND_KICKER = resolveBrandKicker();

const accentByType = {
	paper: '#d4a574',
	note: '#00a6a6',
	memo: '#3b82f6',
};

const capabilityCards = [
	{ slug: 'defense-technology-strategy', title: 'Defense Technology Strategy' },
	{ slug: 'mission-digital-engineering', title: 'Mission & Digital Engineering' },
	{ slug: 'software-modernization-devsecops', title: 'Software Modernization & DevSecOps' },
	{ slug: 'data-ai-governed-autonomy', title: 'Data, AI & Governed Autonomy' },
	{ slug: 'technology-insertion-transition', title: 'Technology Insertion & Transition' },
	{ slug: 'technical-capture-proposal-strategy', title: 'Technical Capture & Proposal Strategy' },
	{ slug: 'enterprise-policy-governance', title: 'Enterprise Policy & Governance' },
];

const cards = [
	{
		file: 'default.png',
		accent: '#00a6a6',
		title: 'Adam Boas',
		subtitle: 'Trusted autonomy, control planes, and execution at tempo',
		kicker: BRAND_KICKER,
	},
	{
		file: 'home.png',
		accent: '#00a6a6',
		title: 'Adam Boas',
		subtitle: 'Defense technology strategy, mission systems, modernization, and transition',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	},
	{
		file: 'strategic-work.png',
		accent: '#d4a574',
		title: 'Selected Strategic Work',
		subtitle: 'Defense technology strategy, mission systems, modernization, capture, transition, and governed AI',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	},
	{
		file: 'writing.png',
		accent: '#00a6a6',
		title: 'Writing',
		subtitle: 'Notes, memos, and papers on AI systems and governance',
		kicker: BRAND_KICKER,
	},
	{
		file: 'events.png',
		accent: '#00a6a6',
		title: 'DoW Events',
		subtitle:
			'Built to track upcoming DoW events with trusted links, source transparency, public government contacts, and practical acquisition context in one place.',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 4,
	},
	{
		file: 'opportunities.png',
		accent: '#00a6a6',
		title: 'Opportunity Intelligence',
		subtitle: 'Unified SAM.gov and SBIR/STTR opportunity analysis with source-aware workflows',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	},
	{
		file: 'opportunities-sam.png',
		accent: '#00a6a6',
		title: 'Opportunity Intelligence - SAM.gov',
		subtitle: 'Federal opportunities and signal overlays from SAM.gov sources',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	},
	{
		file: 'opportunities-sbir.png',
		accent: '#d4a574',
		title: 'Opportunity Intelligence - SBIR/STTR',
		subtitle: 'DoD SBIR and STTR topics with source-specific filters and analysis',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	},
	{
		file: 'capabilities.png',
		accent: '#00a6a6',
		title: 'Capabilities',
		subtitle: 'Strategy, mission engineering, software modernization, governed AI, transition, capture, and policy',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	},
	{
		file: 'profile.png',
		accent: '#00a6a6',
		title: 'Profile',
		subtitle: 'Career, speaking engagements, credentials, and delivery record',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	},
	{
		file: 'speaking.png',
		accent: '#00a6a6',
		title: 'Speaking',
		subtitle: 'Talks and panels across AI, autonomy, governance, and implementation',
		kicker: BRAND_KICKER,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	},
	{
		file: 'paper.png',
		accent: '#d4a574',
		title: 'Paper',
		subtitle: 'Long-form technical architecture and reference work',
		kicker: BRAND_KICKER,
	},
	{
		file: 'note.png',
		accent: '#00a6a6',
		title: 'Note',
		subtitle: 'Short-form insights, experiments, and synthesis',
		kicker: BRAND_KICKER,
	},
	{
		file: 'memo.png',
		accent: '#3b82f6',
		title: 'Memo',
		subtitle: 'Focused briefs and decision-ready technical analysis',
		kicker: BRAND_KICKER,
	},
	...capabilityCards.map((capability) => ({
		file: `capabilities/${capability.slug}.png`,
		accent: '#00a6a6',
		title: capability.title,
		subtitle: 'Capability deep-dive with linked writing, events, and opportunity intelligence',
		kicker: `${BRAND_KICKER} · CAPABILITY`,
		titleSize: 56,
		titleY: 248,
		titleLineGap: 62,
		maxTitleWidthPx: 980,
		maxTitleLines: 3,
		subtitleSize: 24,
		subtitleLineGap: 30,
		subtitleMaxWidthPx: 1020,
		subtitleMaxLines: 3,
	})),
];

function escapeXml(value = '') {
	return String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

function clip(text = '', max = 120) {
	const s = String(text).replace(/\s+/g, ' ').trim();
	if (s.length <= max) return s;
	return `${s.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

function estimateTextWidth(text = '', fontSize = 52) {
	const narrow = new Set(['i', 'l', 'I', '1', '.', ',', ':', ';', '|', '!', '`', ' ']);
	const wide = new Set(['W', 'M', '@', '#', '%', '&']);
	let units = 0;

	for (const ch of String(text)) {
		if (narrow.has(ch)) {
			units += 0.34;
		} else if (wide.has(ch)) {
			units += 0.95;
		} else if (/[mw]/.test(ch)) {
			units += 0.84;
		} else if (/[A-Z]/.test(ch)) {
			units += 0.74;
		} else {
			units += 0.62;
		}
	}

	return units * fontSize;
}

function trimToWidth(text = '', maxWidthPx = 980, fontSize = 52) {
	let out = String(text).trim();
	if (!out) return out;

	while (out.length > 1 && estimateTextWidth(`${out}…`, fontSize) > maxWidthPx) {
		out = out.slice(0, -1).trimEnd();
	}

	if (!out.endsWith('…')) out += '…';
	return out;
}

function wrapTextByWidth(text = '', { fontSize = 52, maxWidthPx = 980, maxLines = 4 } = {}) {
	const words = String(text).replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
	if (!words.length) return [''];

	const lines = [];
	let current = '';

	for (const word of words) {
		const next = current ? `${current} ${word}` : word;

		if (estimateTextWidth(next, fontSize) <= maxWidthPx) {
			current = next;
			continue;
		}

		if (!current) {
			lines.push(trimToWidth(word, maxWidthPx, fontSize));
		} else {
			lines.push(current);
			current = word;
		}

		if (lines.length >= maxLines - 1) break;
	}

	if (lines.length < maxLines && current) lines.push(current);

	const consumed = lines.join(' ').trim().split(' ').filter(Boolean).length;
	if (consumed < words.length) {
		lines[lines.length - 1] = trimToWidth(lines[lines.length - 1], maxWidthPx, fontSize);
	}

	return lines.slice(0, maxLines);
}

function svgTemplate({
	accent,
	title,
	subtitle,
	kicker = BRAND_KICKER,
	titleSize = 66,
	titleY = 294,
	titleLineGap = Math.round(66 * 1.12),
	maxTitleWidthPx = 980,
	maxTitleLines = 2,
	subtitleSize = 32,
	subtitleLineGap = Math.round(32 * 1.2),
	subtitleMaxWidthPx = 980,
	subtitleMaxLines = 1,
	motif,
}) {
	const titleLines = wrapTextByWidth(title, {
		fontSize: titleSize,
		maxWidthPx: maxTitleWidthPx,
		maxLines: maxTitleLines,
	});
	const titleSpans = titleLines
		.map((line, i) => `<tspan x="90" dy="${i === 0 ? 0 : titleLineGap}">${escapeXml(line)}</tspan>`)
		.join('');

	const subtitleLines = wrapTextByWidth(subtitle, {
		fontSize: subtitleSize,
		maxWidthPx: subtitleMaxWidthPx,
		maxLines: subtitleMaxLines,
	});
	const subtitleSpans = subtitleLines
		.map((line, i) => `<tspan x="90" dy="${i === 0 ? 0 : subtitleLineGap}">${escapeXml(line)}</tspan>`)
		.join('');

	const subtitleStartY = titleY + (titleLines.length - 1) * titleLineGap + Math.round(titleSize * 1.4);
	const subtitleY = Math.min(subtitleStartY, 528);
	const subtitleBlockHeight = (subtitleLines.length - 1) * subtitleLineGap;
	const ruleY = Math.min(subtitleY + subtitleBlockHeight + Math.round(subtitleSize * 1.9), 586);
	const backgroundFill = motif === 'ame' ? '#07111f' : 'url(#bg)';
	const motifSvg =
		motif === 'ame'
			? `
  <g transform="translate(710 112)">
    <rect x="0" y="0" width="390" height="58" rx="13" fill="#2f214c" stroke="#8d70c7" stroke-width="2"/>
    <text x="22" y="25" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="13" font-weight="800" letter-spacing="1.4" fill="#c9b8e7">AGENTIC INFORMATION ENTERPRISE</text>
    <text x="22" y="47" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="18" font-weight="700" fill="#f7f4fb">Ownership · assignment · acceptance</text>
    <rect x="0" y="92" width="390" height="330" rx="20" fill="#0b1626" stroke="#f2bd5f" stroke-width="2.5" stroke-dasharray="10 8"/>
    <rect x="18" y="76" width="176" height="32" rx="16" fill="#30250f" stroke="#f2bd5f"/>
    <text x="34" y="97" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12" font-weight="800" letter-spacing="1.2" fill="#f4c86f">AUTHORITY TO ITERATE</text>
    <path d="M138 180H245" fill="none" stroke="#62b8ee" stroke-width="3" stroke-linecap="round" marker-end="url(#ame-blue-arrow)"/>
    <path d="M278 206V227" fill="none" stroke="#62b8ee" stroke-width="3" stroke-linecap="round" marker-end="url(#ame-blue-arrow)"/>
    <path d="M278 286V299" fill="none" stroke="#55d5ad" stroke-width="3" stroke-linecap="round" marker-end="url(#ame-green-arrow)"/>
    <path d="M252 332H145" fill="none" stroke="#55d5ad" stroke-width="3" stroke-linecap="round" marker-end="url(#ame-green-arrow)"/>
    <path d="M112 306V213" fill="none" stroke="#55d5ad" stroke-width="3" stroke-linecap="round" marker-end="url(#ame-green-arrow)"/>
    <g font-family="Inter, Segoe UI, Arial, sans-serif" font-size="15" font-weight="800" text-anchor="middle">
      <circle cx="112" cy="180" r="26" fill="#113353" stroke="#62b8ee" stroke-width="2"/><text x="112" y="186" fill="#f7f9fc">1</text>
      <circle cx="278" cy="180" r="26" fill="#113353" stroke="#62b8ee" stroke-width="2"/><text x="278" y="186" fill="#f7f9fc">2</text>
      <circle cx="278" cy="260" r="26" fill="#113353" stroke="#62b8ee" stroke-width="2"/><text x="278" y="266" fill="#f7f9fc">3</text>
      <circle cx="278" cy="332" r="26" fill="#11443f" stroke="#55d5ad" stroke-width="2"/><text x="278" y="338" fill="#f7f9fc">4</text>
      <circle cx="112" cy="332" r="26" fill="#11443f" stroke="#55d5ad" stroke-width="2"/><text x="112" y="338" fill="#f7f9fc">5</text>
    </g>
    <text x="195" y="228" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#f7f9fc">MISSION</text>
    <text x="195" y="250" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="18" font-weight="800" fill="#f7f9fc">CAPABILITY</text>
    <rect x="18" y="374" width="168" height="28" rx="8" fill="#17263a" stroke="#6686a8"/>
    <text x="102" y="393" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12" font-weight="800" letter-spacing="1" fill="#d5e1ed">ACP · EXECUTION</text>
    <rect x="204" y="374" width="168" height="28" rx="8" fill="#123b38" stroke="#55d5ad"/>
    <text x="288" y="393" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="12" font-weight="800" letter-spacing="1" fill="#d9f4ec">CAF · EVIDENCE</text>
  </g>`
			: '';

	return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="100%" stop-color="#0b1220"/>
    </linearGradient>
    <marker id="ame-blue-arrow" markerUnits="userSpaceOnUse" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="12" markerHeight="12" orient="auto">
      <path d="M1 1L11 6L1 11L4 6Z" fill="#62b8ee"/>
    </marker>
    <marker id="ame-green-arrow" markerUnits="userSpaceOnUse" viewBox="0 0 12 12" refX="10.5" refY="6" markerWidth="12" markerHeight="12" orient="auto">
      <path d="M1 1L11 6L1 11L4 6Z" fill="#55d5ad"/>
    </marker>
  </defs>
  <rect width="100%" height="100%" fill="${backgroundFill}"/>
  <rect x="0" y="0" width="14" height="630" fill="${accent}"/>
  <rect x="48" y="48" width="1104" height="534" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="2"/>
  ${motifSvg}
  <text x="90" y="130" font-family="Inter, Segoe UI, Roboto, Helvetica, Arial, sans-serif" font-size="34" font-weight="700" fill="#e2e8f0">${escapeXml(kicker)}</text>
  <text x="90" y="${titleY}" font-family="Inter, Segoe UI, Roboto, Helvetica, Arial, sans-serif" font-size="${titleSize}" font-weight="800" fill="#f8fafc">${titleSpans}</text>
  <text x="90" y="${subtitleY}" font-family="Inter, Segoe UI, Roboto, Helvetica, Arial, sans-serif" font-size="${subtitleSize}" font-weight="500" fill="#cbd5e1">${subtitleSpans}</text>
  <rect x="90" y="${ruleY}" width="460" height="2" fill="${accent}" opacity="0.85"/>
</svg>`;
}

async function listMarkdownFiles(dir) {
	const out = [];
	let entries = [];
	try {
		entries = await fs.readdir(dir, { withFileTypes: true });
	} catch {
		return out;
	}

	for (const entry of entries) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			out.push(...(await listMarkdownFiles(full)));
			continue;
		}
		if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'README.md') {
			out.push(full);
		}
	}
	return out;
}

function toIsoDate(v) {
	if (!v) return '';
	const d = new Date(v);
	if (Number.isNaN(d.valueOf())) return String(v).slice(0, 10);
	return d.toISOString().slice(0, 10);
}

async function collectWritingCards() {
	const collected = [];
	const seen = new Set();

	const writingRoot = path.join(ROOT, 'src', 'content', 'writing');
	const writingFiles = await listMarkdownFiles(writingRoot);
	for (const file of writingFiles) {
		const raw = await fs.readFile(file, 'utf-8');
		const fm = matter(raw).data || {};
		if ((fm.status || 'published') !== 'published') continue;

		const type = fm.type;
		if (!['note', 'memo'].includes(type)) continue;

		const slug = path.basename(file, '.md');
		if (seen.has(slug)) continue;
		seen.add(slug);

		const title = fm.title || slug;
		const date = toIsoDate(fm.date);
		const subtitle = fm.summary || `${type.toUpperCase()}${date ? ` · ${date}` : ''}`;

		collected.push({
			file: `writing/${slug}.png`,
			accent: accentByType[type],
			title,
			subtitle,
			kicker: `${BRAND_KICKER} · ${type.toUpperCase()}${date ? ` · ${date}` : ''}`,
			titleSize: 52,
			titleY: 252,
			titleLineGap: 58,
			maxTitleWidthPx: 960,
			maxTitleLines: 4,
			subtitleSize: 24,
			subtitleLineGap: 29,
			subtitleMaxWidthPx: 1020,
			subtitleMaxLines: 3,
		});
	}

	const papersRoot = path.join(ROOT, 'src', 'content', 'papers');
	const paperFiles = await listMarkdownFiles(papersRoot);
	for (const file of paperFiles) {
		const raw = await fs.readFile(file, 'utf-8');
		const fm = matter(raw).data || {};
		if ((fm.status || 'published') !== 'published') continue;

		const slug = path.basename(file, '.md');
		if (seen.has(slug)) continue;
		seen.add(slug);

		const title = fm.title || slug;
		const date = toIsoDate(fm.date);
		const subtitle = fm.description || `PAPER${date ? ` · ${date}` : ''}`;
		const isAutonomousMissionEngineering = slug === 'autonomous-mission-engineering';

		collected.push({
			file: `writing/${slug}.png`,
			motif: isAutonomousMissionEngineering ? 'ame' : undefined,
			accent: accentByType.paper,
			title: isAutonomousMissionEngineering ? 'Autonomous Mission Engineering' : title,
			subtitle: isAutonomousMissionEngineering ? 'Intent + feedback → supported capability' : subtitle,
			kicker: `${BRAND_KICKER} · PAPER${date ? ` · ${date}` : ''}`,
			titleSize: isAutonomousMissionEngineering ? 58 : 52,
			titleY: isAutonomousMissionEngineering ? 246 : 252,
			titleLineGap: isAutonomousMissionEngineering ? 64 : 58,
			maxTitleWidthPx: isAutonomousMissionEngineering ? 560 : 960,
			maxTitleLines: isAutonomousMissionEngineering ? 3 : 4,
			subtitleSize: 24,
			subtitleLineGap: 29,
			subtitleMaxWidthPx: isAutonomousMissionEngineering ? 560 : 1020,
			subtitleMaxLines: isAutonomousMissionEngineering ? 2 : 3,
		});
	}

	return collected;
}

async function main() {
	await fs.mkdir(OUT_DIR, { recursive: true });

	const dynamicWritingCards = await collectWritingCards();
	const allCards = [...cards, ...dynamicWritingCards];

	for (const card of allCards) {
		const svg = Buffer.from(svgTemplate(card));
		const out = path.join(OUT_DIR, card.file);
		await fs.mkdir(path.dirname(out), { recursive: true });
		await sharp(svg).png({ compressionLevel: 9 }).toFile(out);
		console.log(`wrote ${out}`);
	}
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
