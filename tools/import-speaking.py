"""Rebuild the May–August practice bank from the supplied, revision-marked Word document."""
import hashlib
import json
import re
from pathlib import Path
from docx import Document

root = Path(__file__).resolve().parents[1]
doc = Document(root / "data/materials/speaking-may-aug-2026.docx")
bank = {"part1": [], "part2": []}
part = topic = last = None
cue = False
for paragraph in doc.paragraphs:
    # python-docx's .text can omit inserted runs in the updated edition.
    line = "".join(paragraph._p.xpath(".//w:t[not(ancestor::w:del)]/text()")).strip()
    style = paragraph.style.name
    if style == "Heading 1":
        part = "part1" if "Speaking Part 1" in line else "part2" if "Speaking Part 2" in line else None
        topic = None
        continue
    if not part or not line:
        continue
    if style == "Heading 2":
        topic = None
        continue
    if style == "Heading 3" or (part == "part1" and re.match(r"^\d+\.\s*\w.+\[(old|new)", line, re.I)):
        title = re.sub(r"^[\d .*]+", "", line.split("[")[0]).strip()
        if not re.search("[A-Za-z]", title):
            topic = None
            continue
        uid = hashlib.sha256(title.casefold().encode()).hexdigest()[:12]
        topic = dict(id="may26-"+uid, topic=title, zh="5–8 月", season="may26")
        topic.update({"q": []} if part == "part1" else {"say": [], "part3": []})
        bank[part].append(topic)
        last, cue = None, False
        continue
    if not topic or not line.strip("0123456789 "):
        continue
    if "You should say" in line:
        cue = True
        continue
    if "Part 3" in line:
        cue, last = False, None
        continue
    numbered = re.match(r"^\d+[)）]\s*(.*)", line)
    if numbered:
        body = numbered[1]
        if not re.search("[A-Za-z]", body) or "待补" in body:
            last = None
            continue
        last = topic["q" if part == "part1" else "part3"]
        last.append(body)
    elif cue:
        item = line.lstrip("•· ").strip()
        if item and re.search("[A-Za-z]", item):
            if line.startswith("•") or not topic["say"] or re.match(r"(who|what|where|when|why|how|whether|and explain)\b", item, re.I):
                topic["say"].append(item)
            else:
                topic["say"][-1] += " " + item
    elif last and last[-1][-1] not in "?.!" and not line.startswith(("Work", "Study")):
        last[-1] += " " + line
for section, entries in bank.items():
    assert len({t["id"] for t in entries}) == len(entries)
    for t in entries:
        assert t.get("q") or (t.get("say") and t.get("part3")), t
    print(section, len(entries), sum(len(t.get("q", t.get("part3", []))) for t in entries))
(root / "data/speaking-may26.js").write_bytes(("window.SPEAKING_MAY26 = " + json.dumps(bank, ensure_ascii=False, indent=2) + "\n").encode("utf-8"))
