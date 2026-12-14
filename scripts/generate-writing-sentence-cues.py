#!/usr/bin/env python3
"""Add canonical-paper sentence cues to published narration cue files.

This generator consumes the preserved narration chunks and Whisper word timestamps
used for section synchronization. It maps canonical sentences to their speech-safe
rendering, then projects the aligned audio span back to a stable section/block/text
range in the generated paper HTML.

The narration artifacts are release inputs, not site runtime dependencies. The
generated JSON under public/narration/writing is the deployable artifact.
"""

from __future__ import annotations

import argparse
import html
import importlib.util
import json
import re
import subprocess
from dataclasses import dataclass
from difflib import SequenceMatcher
from pathlib import Path
from typing import Callable

from bs4 import BeautifulSoup, Tag


@dataclass(frozen=True)
class Config:
    slug: str
    artifact_dir: str
    alignment_file: str
    script_module: str
    start_id: str
    mode: str
    stop_id: str | None = None


CONFIGS = (
    Config(
        slug="autonomous-mission-engineering",
        artifact_dir="autonomous-mission-engineering-author-narration",
        alignment_file="ame-alignment.json",
        script_module="autonomous-mission-engineering-author-narration/build_narration.py",
        start_id="executive-summary",
        stop_id="references",
        mode="ame",
    ),
    Config(
        slug="acp-ra",
        artifact_dir="acp-ra-author-narration",
        alignment_file="acp-alignment.json",
        script_module="acp-ra-author-narration/build_narration.py",
        start_id="agent-control-plane-reference-architecture-acpra",
        stop_id="appendix-references-authoritative-and-industry-sources",
        mode="html",
    ),
    Config(
        slug="caf-ra",
        artifact_dir="caf-ra-author-narration",
        alignment_file="caf-alignment.json",
        script_module="caf-ra-author-narration/build_narration.py",
        start_id="continuous-assurance-fabric-reference-architecture-cafra",
        mode="html",
    ),
    Config(
        slug="capacity-to-absorb-change",
        artifact_dir="capacity-to-absorb-change-author-narration",
        alignment_file="capacity-alignment.json",
        script_module="capacity-to-absorb-change-author-narration/build_narration.py",
        start_id="executive-summary",
        stop_id="references",
        mode="html",
    ),
    Config(
        slug="agentic-information-enterprise",
        artifact_dir="agentic-information-enterprise-author-narration",
        alignment_file="aie-alignment.json",
        script_module="agentic-information-enterprise-author-narration/build_narration.py",
        start_id="executive-summary",
        stop_id="references",
        mode="html",
    ),
    Config(
        slug="agentic-force-creation",
        artifact_dir="agentic-force-creation-author-narration",
        alignment_file="force-creation-alignment.json",
        script_module="agentic-force-creation-author-narration/build_narration.py",
        start_id="executive-summary",
        stop_id="references",
        mode="html",
    ),
)


@dataclass
class UnitPart:
    target: Tag
    canonical_text: str
    transform: Callable[[str], str]


@dataclass
class SpokenUnit:
    spoken: str
    section_id: str
    parts: list[UnitPart]


@dataclass(frozen=True)
class ParagraphLocation:
    chunk: str
    paragraph_index: int
    text: str


def load_module(path: Path):
    spec = importlib.util.spec_from_file_location(path.parent.name, path)
    if not spec or not spec.loader:
        raise RuntimeError(f"Could not load narration module {path}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def normalized(value: str) -> str:
    value = html.unescape(value).replace("\u00a0", " ")
    return re.sub(r"\s+", " ", value).strip()


def tokenized(value: str) -> list[str]:
    raw = re.sub(
        r"[^a-z0-9]+",
        " ",
        normalized(value).lower().replace("\u2011", "-").replace("\u2013", "-").replace("\u2014", "-"),
    ).split()
    collapsed: list[str] = []
    index = 0
    while index < len(raw):
        if len(raw[index]) == 1 and raw[index].isalpha():
            end = index
            letters: list[str] = []
            while end < len(raw) and len(raw[end]) == 1 and raw[end].isalpha():
                letters.append(raw[end])
                end += 1
            if len(letters) > 1:
                collapsed.append("".join(letters))
                index = end
                continue
        collapsed.append(raw[index])
        index += 1
    return collapsed


def ffprobe_duration(path: Path) -> float:
    value = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=nw=1:nk=1",
            str(path),
        ],
        text=True,
    )
    return float(value.strip())


def raw_tag_text(tag: Tag) -> str:
    clone = BeautifulSoup(str(tag), "html.parser")
    for citation in clone.select("span.citation"):
        citation.decompose()
    value = normalized(clone.get_text(" ", strip=True))
    value = re.sub(r"\s+([,.;:!?\)\]\}])", r"\1", value)
    value = re.sub(r"([\(\[\{])\s+", r"\1", value)
    return re.sub(r"\s*([/→—])\s*", r"\1", value)


def ame_transform(module, value: str) -> str:
    value = module.inline(value)
    replacements = (
        ("A C P reference architecture", "Agent Control Plane reference architecture"),
        ("C A F reference architecture", "Continuous Assurance Fabric reference architecture"),
        ("An Super Intelligence native", "A Super Intelligence native"),
        ("an Super Intelligence coding agent", "a Super Intelligence coding agent"),
        ("An Super Intelligence-produced", "A Super Intelligence produced"),
        ("an Super Intelligence agent", "a Super Intelligence agent"),
        (
            "use Super Intelligence and Super Intelligence in current non-statutory documents",
            "use Super Intelligence, and the abbreviation S I, in current non-statutory documents",
        ),
        ("Allan Dianic", "Allan Dye-ann-ick"),
        ("source sha256", "source hash"),
        ("artifact sha256", "artifact hash"),
    )
    for old, new in replacements:
        value = value.replace(old, new)
    return re.sub(r"\s+([,.;:!?])", r"\1", value).strip()


def candidate_blocks(tag: Tag) -> list[Tag]:
    if tag.name in {"p", "blockquote"}:
        return [tag]
    if tag.name in {"ul", "ol"}:
        return [item for item in tag.find_all("li", recursive=False)]
    if tag.name == "table":
        return [cell for cell in tag.find_all(["th", "td"])]
    if tag.name == "figure":
        caption = tag.find("figcaption")
        return [caption] if isinstance(caption, Tag) else []
    return [
        block
        for child in tag.find_all(recursive=False)
        if isinstance(child, Tag)
        for block in candidate_blocks(child)
    ]


def section_candidates(
    soup: BeautifulSoup,
) -> tuple[dict[str, list[Tag]], dict[int, tuple[str, int]], dict[int, Tag]]:
    by_section: dict[str, list[Tag]] = {}
    positions: dict[int, tuple[str, int]] = {}
    representatives: dict[int, Tag] = {}
    current_section: str | None = None
    duplicate_section = False
    duplicate_cursor = 0
    for child in soup.contents:
        if not isinstance(child, Tag):
            continue
        if child.name in {"h2", "h3"} and child.get("id"):
            current_section = str(child["id"])
            duplicate_section = current_section in by_section
            duplicate_cursor = 0
            by_section.setdefault(current_section, [])
            continue
        if current_section:
            blocks = candidate_blocks(child)
            if not duplicate_section:
                for block in blocks:
                    index = len(by_section[current_section])
                    by_section[current_section].append(block)
                    positions[id(block)] = (current_section, index)
                    representatives[id(block)] = block
                continue

            # Generated paper fragments can contain a repeated section ID. The
            # browser's getElementById contract resolves the first occurrence, so
            # map later duplicate blocks back to the first section instance.
            canonical_blocks = by_section[current_section]
            for block in blocks:
                block_text = raw_tag_text(block)
                match_index = next(
                    (
                        index
                        for index in range(duplicate_cursor, len(canonical_blocks))
                        if canonical_blocks[index].name == block.name
                        and raw_tag_text(canonical_blocks[index]) == block_text
                    ),
                    None,
                )
                if match_index is None and duplicate_cursor < len(canonical_blocks):
                    match_index = duplicate_cursor
                if match_index is None:
                    continue
                positions[id(block)] = (current_section, match_index)
                representatives[id(block)] = canonical_blocks[match_index]
                duplicate_cursor = match_index + 1
    return by_section, positions, representatives


def html_table_unit(module, table: Tag, section_id: str) -> list[SpokenUnit]:
    rows = table.find_all("tr")
    if len(rows) < 2:
        return []
    headers = [module.tag_text(cell) for cell in rows[0].find_all(["th", "td"], recursive=False)]
    units: list[SpokenUnit] = []
    for row in rows[1:]:
        cells = row.find_all(["th", "td"], recursive=False)
        clauses: list[str] = []
        parts: list[UnitPart] = []
        for index, cell in enumerate(cells):
            value = module.tag_text(cell)
            if not value:
                continue
            header = headers[index] if index < len(headers) else f"field {index + 1}"
            clauses.append(f"{header}: {value}")
            parts.append(UnitPart(cell, raw_tag_text(cell), module.speech_safe))
        if clauses:
            units.append(SpokenUnit(". ".join(clauses) + ".", section_id, parts))
    return units


def html_units(soup: BeautifulSoup, module, config: Config) -> list[SpokenUnit]:
    units: list[SpokenUnit] = []
    current_section = config.start_id
    started = False
    for child in soup.contents:
        if not isinstance(child, Tag):
            continue
        child_id = child.get("id")
        if child_id == config.start_id:
            started = True
            current_section = config.start_id
            continue
        if not started:
            continue
        if config.stop_id and child_id == config.stop_id:
            break
        if {"thebibliography", "references"}.intersection(child.get("class", [])):
            break
        if child.name in {"h2", "h3"} and child_id:
            current_section = str(child_id)
        if child.name in {"h1", "h2", "h3", "h4"}:
            spoken = module.tag_text(child)
            if spoken:
                units.append(SpokenUnit(spoken + ".", current_section, []))
        elif child.name in {"p", "blockquote"}:
            spoken = module.tag_text(child)
            if spoken:
                units.append(
                    SpokenUnit(spoken, current_section, [UnitPart(child, raw_tag_text(child), module.speech_safe)])
                )
        elif child.name in {"ul", "ol"}:
            for index, item in enumerate(child.find_all("li", recursive=False), start=1):
                spoken = module.tag_text(item)
                if not spoken:
                    continue
                lead = f"Number {index}, " if child.name == "ol" else ""
                units.append(
                    SpokenUnit(
                        lead + spoken,
                        current_section,
                        [UnitPart(item, raw_tag_text(item), module.speech_safe)],
                    )
                )
        elif child.name == "table":
            units.extend(html_table_unit(module, child, current_section))
        elif child.name == "figure":
            caption = child.find("figcaption")
            if isinstance(caption, Tag):
                spoken = module.tag_text(caption)
                if spoken:
                    units.append(
                        SpokenUnit(
                            f"Figure: {spoken}.",
                            current_section,
                            [UnitPart(caption, raw_tag_text(caption), module.speech_safe)],
                        )
                    )
        elif child.name == "div" and "center" in child.get("class", []):
            for paragraph in child.find_all("p", recursive=False):
                spoken = module.tag_text(paragraph)
                if spoken:
                    units.append(
                        SpokenUnit(
                            spoken,
                            current_section,
                            [UnitPart(paragraph, raw_tag_text(paragraph), module.speech_safe)],
                        )
                    )
    return units


def ame_table_unit(module, table: Tag, section_id: str) -> list[SpokenUnit]:
    rows = table.find_all("tr")
    units: list[SpokenUnit] = []
    for row in rows[1:]:
        cells = row.find_all(["th", "td"], recursive=False)
        if len(cells) < 2:
            continue
        values = [ame_transform(module, raw_tag_text(cell)) for cell in cells]
        units.append(
            SpokenUnit(
                f"{values[0]}. {values[1]}",
                section_id,
                [UnitPart(cell, raw_tag_text(cell), lambda value, m=module: ame_transform(m, value)) for cell in cells[:2]],
            )
        )
    return units


def ame_units(soup: BeautifulSoup, module, config: Config) -> list[SpokenUnit]:
    units: list[SpokenUnit] = []
    started = False
    current_section = config.start_id
    code_replaced = False
    ordinals = getattr(module, "ORDINALS", {})
    for child in soup.contents:
        if not isinstance(child, Tag):
            continue
        child_id = child.get("id")
        if child_id == config.start_id:
            started = True
        if not started:
            continue
        if config.stop_id and child_id == config.stop_id:
            break
        if child.name in {"h2", "h3"} and child_id:
            current_section = str(child_id)
        if child.name in {"h2", "h3", "h4"}:
            spoken = ame_transform(module, raw_tag_text(child))
            if spoken:
                units.append(SpokenUnit(spoken + ".", current_section, []))
        elif child.name == "p":
            spoken = ame_transform(module, raw_tag_text(child))
            if spoken:
                units.append(
                    SpokenUnit(
                        spoken,
                        current_section,
                        [UnitPart(child, raw_tag_text(child), lambda value, m=module: ame_transform(m, value))],
                    )
                )
        elif child.name == "blockquote":
            spoken = ame_transform(module, raw_tag_text(child))
            if spoken:
                units.append(
                    SpokenUnit(
                        spoken,
                        current_section,
                        [UnitPart(child, raw_tag_text(child), lambda value, m=module: ame_transform(m, value))],
                    )
                )
        elif child.name in {"ul", "ol"}:
            for index, item in enumerate(child.find_all("li", recursive=False), start=1):
                value = ame_transform(module, raw_tag_text(item))
                if not value:
                    continue
                lead = f"{ordinals.get(index, f'Number {index}')}, " if child.name == "ol" else ""
                units.append(
                    SpokenUnit(
                        lead + value,
                        current_section,
                        [UnitPart(item, raw_tag_text(item), lambda text, m=module: ame_transform(m, text))],
                    )
                )
        elif child.name == "table":
            units.extend(ame_table_unit(module, child, current_section))
        elif child.name == "pre" and not code_replaced:
            code_replaced = True
            units.append(
                SpokenUnit(
                    "The paper includes an illustrative machine-readable release profile. "
                    "I will not read the notation aloud. The important point is that the record binds "
                    "the exact release, source and artifact identities, baseline delta, target environment, "
                    "authority to iterate, producer identity, model and toolchain, composition evidence, "
                    "requirement-linked claims, exceptions, accepting authority, rollback, stop conditions, "
                    "and evidence-reuse limits into one integrity-protected profile.",
                    current_section,
                    [],
                )
            )
    return units


def sentence_spans(value: str) -> list[tuple[int, int, str]]:
    value = normalized(value)
    if not value:
        return []
    abbreviations = {
        "e.g.",
        "i.e.",
        "etc.",
        "fig.",
        "no.",
        "vs.",
        "mr.",
        "mrs.",
        "dr.",
        "u.s.",
    }
    spans: list[tuple[int, int, str]] = []
    start = 0
    for match in re.finditer(r"[.!?]+[\"'’”)]*", value):
        end = match.end()
        if end < len(value) and not value[end].isspace():
            continue
        before = value[start:end].strip().lower()
        last_word = before.split()[-1] if before.split() else ""
        next_index = end
        while next_index < len(value) and value[next_index].isspace():
            next_index += 1
        if match.group(0).startswith("."):
            if last_word in abbreviations:
                continue
            if match.start() > 0 and match.start() + 1 < len(value):
                if value[match.start() - 1].isdigit() and value[match.start() + 1].isdigit():
                    continue
            if re.search(r"(?:\b[A-Z]\.){1,}[A-Z]?\.?$", value[start:end]):
                continue
        if next_index < len(value) and value[next_index].islower():
            continue
        sentence_start = start
        while sentence_start < end and value[sentence_start].isspace():
            sentence_start += 1
        sentence_end = end
        while sentence_end > sentence_start and value[sentence_end - 1].isspace():
            sentence_end -= 1
        if sentence_end > sentence_start:
            spans.append((sentence_start, sentence_end, value[sentence_start:sentence_end]))
        start = next_index
    if start < len(value):
        sentence_start = start
        while sentence_start < len(value) and value[sentence_start].isspace():
            sentence_start += 1
        if sentence_start < len(value):
            spans.append((sentence_start, len(value), value[sentence_start:]))
    return spans


def paragraph_locations(artifact: Path) -> tuple[list[ParagraphLocation], dict[str, list[str]], dict[str, list[int]]]:
    locations: list[ParagraphLocation] = []
    by_chunk: dict[str, list[str]] = {}
    offsets: dict[str, list[int]] = {}
    for path in sorted((artifact / "chunks").glob("chunk-*.txt")):
        paragraphs = [value.strip() for value in path.read_text(encoding="utf-8").split("\n\n") if value.strip()]
        by_chunk[path.stem] = paragraphs
        running = 0
        chunk_offsets: list[int] = []
        for paragraph_index, paragraph in enumerate(paragraphs):
            chunk_offsets.append(running)
            running += len(tokenized(paragraph))
            locations.append(ParagraphLocation(path.stem, paragraph_index, paragraph))
        offsets[path.stem] = chunk_offsets
    return locations, by_chunk, offsets


def locate_units(units: list[SpokenUnit], locations: list[ParagraphLocation]) -> list[tuple[SpokenUnit, ParagraphLocation]]:
    located: list[tuple[SpokenUnit, ParagraphLocation]] = []
    cursor = 0
    for unit in units:
        target = normalized(unit.spoken)
        match_index = next(
            (index for index in range(cursor, len(locations)) if normalized(locations[index].text) == target),
            None,
        )
        if match_index is None:
            target_tokens = tokenized(target)
            scored = [
                (
                    SequenceMatcher(None, target_tokens, tokenized(locations[index].text), autojunk=False).ratio(),
                    index,
                )
                for index in range(cursor, min(len(locations), cursor + 18))
            ]
            score, match_index = max(scored, default=(0.0, -1))
            if score < 0.88:
                if not unit.parts:
                    # Headings can be renamed in the canonical paper after audio is
                    # released. They carry section state but no sentence target, so
                    # leave the script cursor in place and continue with body prose.
                    continue
                raise RuntimeError(f"Could not locate narration paragraph after {cursor}: {unit.spoken[:120]} (best {score:.3f})")
        located.append((unit, locations[match_index]))
        cursor = match_index + 1
    return located


def heard_alignment(script_words: list[str], heard_words: list[dict]) -> tuple[dict[int, int], list[int]]:
    heard_tokens: list[str] = []
    token_to_word: list[int] = []
    for word_index, word in enumerate(heard_words):
        for token in tokenized(str(word["word"])):
            heard_tokens.append(token)
            token_to_word.append(word_index)
    matcher = SequenceMatcher(None, script_words, heard_tokens, autojunk=False)
    direct: dict[int, int] = {}
    for block in matcher.get_matching_blocks():
        for offset in range(block.size):
            direct[block.a + offset] = block.b + offset
    return direct, token_to_word


def align_span(
    script_start: int,
    script_end: int,
    direct: dict[int, int],
    token_to_word: list[int],
    heard_words: list[dict],
) -> tuple[float, float, float] | None:
    matches = [index for index in range(script_start, script_end) if index in direct]
    if not matches:
        previous = max((index for index in direct if index < script_start), default=None)
        following = min((index for index in direct if index >= script_end), default=None)
        if previous is None or following is None:
            return None
        previous_word = token_to_word[direct[previous]]
        following_word = token_to_word[direct[following]]
        start = float(heard_words[previous_word]["end"])
        end = float(heard_words[following_word]["start"])
        if end <= start + 0.08:
            return None
        return start, end, 0.6
    first_script = matches[0]
    last_script = matches[-1]
    first_word = token_to_word[direct[first_script]]
    last_word = token_to_word[direct[last_script]]
    start = max(0.0, float(heard_words[first_word]["start"]) - min(0.5, 0.12 * (first_script - script_start)))
    end = float(heard_words[last_word]["end"]) + min(0.5, 0.12 * (script_end - 1 - last_script))
    coverage = len(matches) / max(1, script_end - script_start)
    return start, max(start + 0.08, end), coverage


def locate_part_sentences(unit: SpokenUnit, part: UnitPart, cursor: int) -> tuple[list[dict], int]:
    unit_tokens = tokenized(unit.spoken)
    results: list[dict] = []
    for text_start, text_end, sentence in sentence_spans(part.canonical_text):
        spoken_sentence = part.transform(sentence)
        sentence_tokens = tokenized(spoken_sentence)
        if not sentence_tokens:
            continue
        exact_index = next(
            (
                index
                for index in range(cursor, len(unit_tokens) - len(sentence_tokens) + 1)
                if unit_tokens[index : index + len(sentence_tokens)] == sentence_tokens
            ),
            None,
        )
        if exact_index is not None:
            token_start = exact_index
            token_end = exact_index + len(sentence_tokens)
            similarity = 1.0
        else:
            matcher = SequenceMatcher(None, unit_tokens[cursor:], sentence_tokens, autojunk=False)
            blocks = [block for block in matcher.get_matching_blocks() if block.size]
            matched = sum(block.size for block in blocks)
            if not blocks or matched < min(2, len(sentence_tokens)):
                continue
            token_start = cursor + min(block.a for block in blocks)
            token_end = cursor + max(block.a + block.size for block in blocks)
            similarity = matched / len(sentence_tokens)
            if similarity < 0.56:
                continue
        results.append(
            {
                "text": sentence,
                "text_start": text_start,
                "text_end": text_end,
                "token_start": token_start,
                "token_end": token_end,
                "text_similarity": round(similarity, 4),
            }
        )
        cursor = max(cursor, token_end)
    return results, cursor


def section_for_time(section_cues: list[dict], time_value: float) -> dict | None:
    for cue in section_cues:
        if float(cue["start"]) <= time_value < float(cue["end"]) + 0.01:
            return cue
    return None


def build_sentence_cues(
    config: Config,
    site_root: Path,
    artifacts_root: Path,
    alignments_root: Path,
) -> tuple[dict, dict]:
    artifact = artifacts_root / config.artifact_dir
    module = load_module(artifacts_root / config.script_module)
    html_path = site_root / "src" / "generated" / "papers" / f"{config.slug}.html"
    html_text = html_path.read_text(encoding="utf-8")
    if len(re.findall(r'id="executive-summary"', html_text, flags=re.I)) > 1:
        html_text = re.sub(
            r'^\s*<h2\s+class="unnumbered"\s+id="executive-summary"[\s\S]*?(?=<h2\b)',
            "",
            html_text,
            count=1,
            flags=re.I,
        )
    soup = BeautifulSoup(html_text, "html.parser")
    _, block_positions, block_representatives = section_candidates(soup)
    units = html_units(soup, module, config) if config.mode == "html" else ame_units(soup, module, config)
    locations, paragraphs_by_chunk, paragraph_offsets = paragraph_locations(artifact)
    located = locate_units(units, locations)

    alignment_path = alignments_root / config.alignment_file
    alignments = json.loads(alignment_path.read_text(encoding="utf-8"))
    chunk_audio = sorted((artifact / "audio").glob("chunk-*.mp3"))
    chunk_offsets: dict[str, float] = {}
    running = 0.0
    for path in chunk_audio:
        chunk_offsets[path.stem] = running
        running += ffprobe_duration(path)

    alignment_maps: dict[str, tuple[dict[int, int], list[int]]] = {}
    for chunk, paragraphs in paragraphs_by_chunk.items():
        script_words = tokenized(" ".join(paragraphs))
        alignment_maps[chunk] = heard_alignment(script_words, alignments[chunk])

    cue_path = site_root / "public" / "narration" / "writing" / f"{config.slug}.json"
    payload = json.loads(cue_path.read_text(encoding="utf-8"))
    section_cues = payload["cues"]
    raw_sentences: list[dict] = []
    total_sentences = 0

    for unit, location in located:
        unit_cursor = 0
        for part in unit.parts:
            position = block_positions.get(id(part.target))
            if not position:
                continue
            section_id, block_index = position
            if section_id != unit.section_id:
                continue
            representative = block_representatives.get(id(part.target), part.target)
            canonical_part = UnitPart(representative, raw_tag_text(representative), part.transform)
            total_sentences += len(sentence_spans(canonical_part.canonical_text))
            sentence_records, unit_cursor = locate_part_sentences(unit, canonical_part, unit_cursor)
            chunk = location.chunk
            script_offset = paragraph_offsets[chunk][location.paragraph_index]
            direct, token_to_word = alignment_maps[chunk]
            heard_words = alignments[chunk]
            for record in sentence_records:
                aligned = align_span(
                    script_offset + record["token_start"],
                    script_offset + record["token_end"],
                    direct,
                    token_to_word,
                    heard_words,
                )
                if not aligned:
                    continue
                local_start, local_end, audio_coverage = aligned
                start = chunk_offsets[chunk] + local_start
                end = chunk_offsets[chunk] + local_end
                section_cue = section_for_time(section_cues, start)
                if not section_cue or section_cue["section_id"] != section_id:
                    continue
                raw_sentences.append(
                    {
                        "start": start,
                        "raw_end": end,
                        "section_id": section_id,
                        "block_index": block_index,
                        "text_start": record["text_start"],
                        "text_end": record["text_end"],
                        "text": record["text"],
                        "confidence": round(record["text_similarity"] * audio_coverage, 4),
                    }
                )

    raw_sentences.sort(key=lambda cue: (cue["start"], cue["section_id"], cue["block_index"], cue["text_start"]))
    sentences: list[dict] = []
    previous_start = -1.0
    for index, cue in enumerate(raw_sentences):
        start = max(cue["start"], previous_start + 0.01)
        section_cue = next(item for item in section_cues if item["section_id"] == cue["section_id"])
        next_start = None
        if index + 1 < len(raw_sentences) and raw_sentences[index + 1]["section_id"] == cue["section_id"]:
            next_start = raw_sentences[index + 1]["start"]
        raw_end = min(cue["raw_end"], float(section_cue["end"]))
        if next_start is not None:
            gap = next_start - raw_end
            end = next_start if gap <= 1.25 else min(next_start, raw_end + 0.25)
        else:
            end = min(float(section_cue["end"]), raw_end + 0.25)
        if end <= start + 0.04:
            continue
        sentences.append(
            {
                "start": round(start, 2),
                "end": round(end, 2),
                "section_id": cue["section_id"],
                "block_index": cue["block_index"],
                "text_start": cue["text_start"],
                "text_end": cue["text_end"],
                "text": cue["text"],
            }
        )
        previous_start = start

    payload["schema_version"] = "2.0"
    payload["alignment"] = "preserved-render-segments+whisper-word-timestamps+canonical-sentence-mapping"
    payload["sentences"] = sentences
    stats = {
        "slug": config.slug,
        "sentence_cues": len(sentences),
        "canonical_sentences": total_sentences,
        "coverage": round(len(sentences) / total_sentences, 4) if total_sentences else 0,
    }
    return payload, stats


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--site-root", type=Path, default=Path.cwd())
    parser.add_argument("--artifacts-root", type=Path, default=Path("/home/anboas/clawd/artifacts"))
    parser.add_argument(
        "--alignments-root",
        type=Path,
        default=Path("/home/anboas/clawd/artifacts/narration-highlighting"),
    )
    parser.add_argument("--write", action="store_true")
    parser.add_argument("--slug", choices=[config.slug for config in CONFIGS])
    args = parser.parse_args()

    for config in CONFIGS:
        if args.slug and config.slug != args.slug:
            continue
        payload, stats = build_sentence_cues(config, args.site_root, args.artifacts_root, args.alignments_root)
        output = args.site_root / "public" / "narration" / "writing" / f"{config.slug}.json"
        if args.write:
            output.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(json.dumps(stats, sort_keys=True))


if __name__ == "__main__":
    main()
