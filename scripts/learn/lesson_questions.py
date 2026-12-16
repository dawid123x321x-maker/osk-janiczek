"""Writes src/content/lesson-questions.json: the official questions used by lessons.

Reads question numbers from src/content/lessons/*.ts ("question: 1234" and "quiz: [..]")
and copies text, answers, correct answer and media key from data/questions-b.json,
so lesson pages do not load the whole 2 MB bank.

Usage: python3 scripts/learn/lesson_questions.py
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[2]
bank = {q["id"]: q for q in json.loads((ROOT / "data/questions-b.json").read_text())["questions"]}

ids = set()
for f in sorted((ROOT / "src/content/lessons").glob("*.ts")):
    src = f.read_text()
    ids.update(int(m) for m in re.findall(r"question:\s*(\d+)", src))
    for quiz in re.findall(r"quiz:\s*\[([^\]]*)\]", src):
        ids.update(int(m) for m in re.findall(r"\d+", quiz))

missing = sorted(i for i in ids if i not in bank)
if missing:
    raise SystemExit(f"Not in the cat. B bank: {missing}")

out = []
for i in sorted(ids):
    q = bank[i]
    media = q.get("media")
    out.append({
        "id": i,
        "text": q["text"],
        "a": q["a"], "b": q["b"], "c": q["c"],
        "correct": q["correct"],
        "type": q["type"],
        "scope": q["scope"],
        "points": q["points"],
        "media": media,
        "mediaKind": None if not media else ("video" if media.endswith(".mp4") else "image"),
    })

path = ROOT / "src/content/lesson-questions.json"
path.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
print(f"{len(out)} questions -> {path.relative_to(ROOT)}")
