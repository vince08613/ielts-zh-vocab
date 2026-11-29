"""Build a bilingual reading pack from the paired Cambridge bilingual documents.
Usage: python tools/build-cambridge.py [--pilot] [--source DIRECTORY] [--output FILE]
Dependencies: python-docx. Optional sidecars are named 剑19T1P1.json next to each test.
"""
import argparse
import base64
import json
import hashlib
import re
from pathlib import Path

from docx import Document

ROOT = Path(__file__).resolve().parents[1]
PRIVATE = ROOT.parent / "雅思自用资料" / "ielts-bank"


def read_test(path, book, test):
    doc = Document(path)
    papers = []
    current = None
    para = None
    for block in doc.paragraphs:
        text = " ".join(block.text.split())
        heading = re.fullmatch(r"READING\s+PASSAGE\s+([1-3])", text, re.I)
        if heading:
            part = int(heading[1])
            current = dict(id=f"c{book}-t{test}-p{part}", book=book, test=test, part=part,
                           title="", source=path.name, paras=[], questions=[], plates=[], issues=[])
            papers.append(current)
            para = None
            continue
        if current is None:
            continue
        if re.fullmatch("[A-Z]", text):
            para = dict(label=text, text="", images=[])
            current["paras"].append(para)
            continue
        images = []
        for image in block._p.xpath('.//a:blip'):
            rid = image.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed")
            part = doc.part.related_parts[rid]
            images.append("data:" + part.content_type + ";base64," + base64.b64encode(part.blob).decode())
        # Translations are separate paragraphs in these sources. Preserve the English wording.
        # Some English paragraphs use a standalone CJK numeral as a dash in the source.
        if "一" in text and not re.search("[\u3400-\u9fff]", text.replace("一", "")) and re.search(r"[A-Za-z]{2,}", text):
            text = text.replace("一", "—")
        chinese = bool(re.search("[\u3400-\u9fff]", text))
        if chinese and para:
            para.setdefault("translation", []).append(text)
        if chinese and para and para["label"] != "导读" and para.get("_previous"):
            en = para.pop("_previous")
            if 45 <= len(en) <= 220 and 12 <= len(text) <= 130 and not para.get("_pair"):
                para["_pair"] = [en, text]
        if not images and (chinese or not text):
            continue
        if not para and not current["title"] and text and not chinese:
            current["title"] = text
            continue
        if para is None:
            para = dict(label="导读", text="", images=[])
            current["paras"].append(para)
        if not chinese:
            para["text"] = " ".join(filter(None, [para["text"], text]))
            para["_previous"] = text
        para["images"].extend(images)
    if [p["part"] for p in papers] != [1, 2, 3]:
        raise ValueError(f"{path}: 请核对文章标题和篇次")
    for p in papers:
        pairs = []
        seen = {}
        raw = [x["label"] for x in p["paras"]]
        if len(set(raw)) != len(raw):
            p["issues"].append("待校对：原件段号重复，页面按出现顺序区分")
            for x in p["paras"]:
                label = x["label"]
                if raw.count(label) > 1:
                    seen[label] = seen.get(label, 0) + 1
                    x["label"] = f"{label}（第{seen[label]}处）"
        labels = [x["label"] for x in p["paras"] if x["label"] != "导读"]
        for para in p["paras"]:
            pair = para.pop("_pair", None)
            para.pop("_previous", None)
            if pair and sum(pair[0] in item["text"] for item in p["paras"]) == 1:
                pairs.append((para["label"], *pair))
        pairs.sort(key=lambda x: hashlib.sha256((p["id"] + x[0]).encode()).digest())
        p["locate"] = [dict(n=i, prompt=zh, options=labels, limit=0, keys=[label], plate=None,
                            why=dict(label=label, keyword=zh, phrase=en, detail="对照这句原文，核实中文线索中的对象、动作和限定条件。"))
                       for i, (label, en, zh) in enumerate(pairs[:5], 1)]
    return papers


def enrich(p, source):
    extra = source.with_name(f"{source.stem}P{p['part']}.json")
    if extra.exists():
        data = json.loads(extra.read_text(encoding="utf-8-sig"))
        p["issues"].extend(data.get("issues", []))
        for key in ("questions", "plates", "questionSource"):
            if key in data:
                p[key] = data[key]
    for q in p["questions"]:
        why = q.get("why")
        if why and not any(x["label"] == why["label"] and why["phrase"] in x["text"] for x in p["paras"]):
            raise ValueError(f"{p['id']} Q{q['n']}: 原文定位失配")
    if not p["title"]:
        p["issues"].append("原件未列篇名，列表显示原文开头")
    if any("compare-son" in x["text"] for x in p["paras"]):
        p["issues"].append("待校对：D 段 compare-son 疑为转录错误")
    if any("�" in para["text"] for para in p["paras"]):
        p["issues"].append("待校对：原文含无法识别的字符")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--pilot", action="store_true")
    parser.add_argument("--source", type=Path, default=ROOT / "雅思真题")
    parser.add_argument("--output", type=Path, default=PRIVATE / "cambridge-reading.json")
    args = parser.parse_args()
    paths = [args.source / "19" / "剑19T1.docx"] if args.pilot else sorted(args.source.rglob("*.docx"))
    papers = []
    for path in paths:
        match = re.fullmatch(r"剑(\d+)T(\d+)", path.stem, re.I)
        if not match:
            continue
        for p in read_test(path, *map(int, match.groups())):
            if args.pilot and p["part"] != 1:
                continue
            enrich(p, path)
            papers.append(p)
    if not papers or len({p["id"] for p in papers}) != len(papers):
        raise ValueError("输入为空或册套篇标识重复")
    papers.sort(key=lambda p: (-p["book"], p["test"], p["part"]))
    out = args.output
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_suffix(".tmp")
    tmp.write_text(json.dumps({"format": "cambridge-reading-v1", "papers": papers}, ensure_ascii=False,
                              separators=(",", ":")), encoding="utf-8")
    tmp.replace(out)
    print(f"{len(papers)} 篇 / {sum(len(p['questions']) for p in papers)} 题 -> {out}")


if __name__ == "__main__":
    main()
