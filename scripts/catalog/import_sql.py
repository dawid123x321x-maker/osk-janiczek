"""Writes SQL files that upsert data/questions-b.json into public.questions.

Usage: python3 scripts/catalog/import_sql.py data/questions-b.json OUT_DIR [CHUNK]
Each file is small enough for the Supabase SQL editor. Run them in order.
"""
import json
import sys
from pathlib import Path


def main(src: str, out_dir: str, chunk: int = 450) -> None:
    data = json.load(open(src, encoding="utf-8"))
    catalog = data["catalog"]
    rows = [
        {
            "id": q["id"], "text": q["text"], "answer_a": q["a"], "answer_b": q["b"], "answer_c": q["c"],
            "correct": q["correct"], "type": q["type"], "scope": q["scope"], "points": q["points"],
            "media": q["media"] or None,
            "translations": {k: q[k] for k in ("en", "de", "ua") if q.get(k) and q[k].get("text")},
        }
        for q in data["questions"]
    ]
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    parts = [rows[i:i + chunk] for i in range(0, len(rows), chunk)]
    for n, part in enumerate(parts, 1):
        payload = json.dumps(part, ensure_ascii=False, separators=(",", ":"))
        assert "$q$" not in payload
        sql = f"""-- questions import {n}/{len(parts)}, catalog {catalog}
insert into public.questions (id, catalog, text, answer_a, answer_b, answer_c, correct, type, scope, points, media, translations, is_active, updated_at)
select r.id, '{catalog}', r.text, r.answer_a, r.answer_b, r.answer_c, r.correct, r.type, r.scope, r.points, r.media, coalesce(r.translations, '{{}}'::jsonb), true, now()
from jsonb_to_recordset($q${payload}$q$::jsonb) as r(id int, text text, answer_a text, answer_b text, answer_c text, correct text, type text, scope text, points smallint, media text, translations jsonb)
on conflict (id) do update set catalog = excluded.catalog, text = excluded.text, answer_a = excluded.answer_a,
  answer_b = excluded.answer_b, answer_c = excluded.answer_c, correct = excluded.correct, type = excluded.type,
  scope = excluded.scope, points = excluded.points, media = excluded.media, translations = excluded.translations,
  is_active = true, updated_at = now();
"""
        if n == len(parts):
            sql += f"""
update public.questions set is_active = false where catalog <> '{catalog}';
select count(*) filter (where is_active) as active, count(*) filter (where scope = 'basic' and is_active) as basic,
  count(*) filter (where scope = 'specialist' and is_active) as specialist from public.questions;
"""
        (out / f"import-{n}.sql").write_text(sql, encoding="utf-8")
        print(out / f"import-{n}.sql", len(sql.encode()))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 450)
