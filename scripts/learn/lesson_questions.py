"""Writes src/content/lesson-questions.json: the official questions used by lessons.

Reads question numbers from src/content/lessons/*.ts ("question: 1234" and "quiz: [..]")
and adds, for every lesson, the pool of bank questions assigned to it by
lesson_coverage.py; the lesson test draws 10 random questions from that pool.
Copies text, answers, correct answer and media key from data/questions-b.json,
so lesson pages do not load the whole bank.

Usage: python3 scripts/learn/lesson_questions.py
"""
import json
import pathlib
import importlib.util
import re

ROOT = pathlib.Path(__file__).resolve().parents[2]
bank = {q["id"]: q for q in json.loads((ROOT / "data/questions-b.json").read_text())["questions"]}

spec = importlib.util.spec_from_file_location("lesson_coverage", ROOT / "scripts/learn/lesson_coverage.py")
coverage = importlib.util.module_from_spec(spec)
spec.loader.exec_module(coverage)

ids = set()
pools = {}
for f in sorted((ROOT / "src/content/lessons").glob("*.ts")):
    src = f.read_text()
    slug = re.search(r'slug: "([^"]+)"', src).group(1)
    examples = {int(m) for m in re.findall(r"question:\s*(\d+)", src)}
    quiz = {int(m) for q in re.findall(r"quiz:\s*\[([^\]]*)\]", src) for m in re.findall(r"\d+", q)}
    pools[slug] = quiz
    ids |= examples | quiz
for q in bank.values():
    slug = coverage.assign(q)
    if slug in pools:
        pools[slug].add(q["id"])
# Worked examples show the answer, so they never come up in the test of their own lesson.
for f in sorted((ROOT / "src/content/lessons").glob("*.ts")):
    src = f.read_text()
    slug = re.search(r'slug: "([^"]+)"', src).group(1)
    pools[slug] -= {int(m) for m in re.findall(r"question:\s*(\d+)", src)}
for pool in pools.values():
    ids |= pool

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
result = {"pools": {k: sorted(v) for k, v in sorted(pools.items())}, "questions": out}
path.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")) + "\n")
small = {k: len(v) for k, v in pools.items() if len(v) < 20}
print(f"{len(out)} questions, {len(pools)} pools -> {path.relative_to(ROOT)}; small pools: {small}")
