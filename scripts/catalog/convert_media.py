"""Convert official question media to web formats.

WMV -> MP4 (H.264, no audio, faststart) plus a JPG poster frame; JPG -> WebP.
Usage: python3 -I scripts/catalog/convert_media.py <questions.json> <media_dir> <out_dir> [workers]
Skips files that already exist in out_dir, so it can be resumed.
"""
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor


def convert(src: str, key: str, out_dir: str) -> str:
    dst = os.path.join(out_dir, key)
    if os.path.exists(dst) and os.path.getsize(dst) > 0:
        return "skip"
    tmp = dst + ".part"
    if key.endswith(".mp4"):
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", src, "-c:v", "libx264", "-preset", "slow", "-crf", "20",
               "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", "-f", "mp4", tmp]
        subprocess.run(cmd, check=True)
        poster = dst[:-4] + ".jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-frames:v", "1", "-q:v", "2", poster], check=True)
    else:
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", src, "-c:v", "libwebp", "-quality", "82", "-f", "webp", tmp]
        subprocess.run(cmd, check=True)
    os.replace(tmp, dst)
    return "ok"


def main(questions: str, media_dir: str, out_dir: str, workers: int = 2) -> None:
    os.makedirs(out_dir, exist_ok=True)
    items = {}
    for q in json.load(open(questions, encoding="utf-8"))["questions"]:
        if q["media_file"]:
            items[q["media"]] = os.path.join(media_dir, q["media_file"])
    done = 0
    with ThreadPoolExecutor(workers) as pool:
        futures = {pool.submit(convert, src, key, out_dir): key for key, src in items.items()}
        for f in futures:
            try:
                f.result()
            except Exception as e:  # keep going, report at the end
                print("FAIL", futures[f], e, flush=True)
            done += 1
            if done % 50 == 0:
                print(f"{done}/{len(items)}", flush=True)
    print("done", done)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 2)
