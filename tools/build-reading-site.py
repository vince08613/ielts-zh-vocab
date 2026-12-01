"""Build the public bilingual reading pack and the accompanying one-word exercises."""
import argparse
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("input", type=Path)
parser.add_argument("--output", type=Path, default=root / "data" / "cambridge-reading.json")
args = parser.parse_args()
pack = json.loads(args.input.read_text(encoding="utf-8"))
if pack.get("format") != "cambridge-reading-v1":
    raise ValueError("请选择 cambridge-reading-v1 题包")
references = json.loads((Path(__file__).parent / "reading-reference-keys.json").read_text(encoding="utf-8"))
for paper in pack["papers"]:
    for question in paper["questions"]:
        keys = references.get(paper["id"], {}).get(str(question["n"]))
        if keys and not question["keys"]:
            question["keys"] = keys
            question["keySource"] = "本站参考答案"
    paper.pop("source", None)
    gaps = []
    for item in paper.get("locate", []):
        sentence = item["why"]["phrase"]
        label = item["why"]["label"]
        if not any(p["label"] == label and sentence in p["text"] for p in paper["paras"]):
            raise ValueError(f"{paper['id']}: missing source sentence")
        # Pick a non-initial, lower-case content word that appears once in this sentence.
        tokens = list(re.finditer(r"(?<![A-Za-z'-])[a-z]{4,}(?![A-Za-z'-])", sentence))
        stop = set("they them their then than there these those this that which what where when were have been from with into only also will would could should some very much more other most even does".split())
        choices = [t for t in tokens if t.start() and t.group() not in stop and
                   len(re.findall(r"\b"+t.group()+r"\b", sentence, re.I)) == 1]
        if not choices:
            continue
        target = max(choices, key=lambda t: (min(len(t.group()), 12), -t.start()))
        word = target.group()
        prompt = sentence[:target.start()] + "_____" + sentence[target.end():]
        gaps.append(dict(n=len(gaps)+1, prompt=prompt, options=[], keys=[word], limit=1, plate=None,
                         why=dict(label=label, keyword=word, phrase=sentence,
                                  detail=f"在 {label} 段找到这句原文，检查空格前后的搭配，并核对 {word} 的拼写。")))
    paper["gaps"] = gaps
out = args.output
out.parent.mkdir(parents=True, exist_ok=True)
encoded = json.dumps(pack, ensure_ascii=False, separators=(",", ":")).encode()
out.write_bytes(encoded)
print(f"{len(pack['papers'])} passages / {sum(len(p['questions']) for p in pack['papers'])} original questions / {sum(len(p['gaps']) for p in pack['papers'])} cloze exercises / {hashlib.sha256(encoded).hexdigest()[:12]}")
