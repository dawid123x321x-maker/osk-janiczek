"""Syncs converted question media to the private R2 bucket, staying inside the free tier.

Usage: python3 scripts/catalog/upload_media.py MEDIA_DIR [--dry-run] [--delete-obsolete]
Env: R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, optional R2_ACCOUNT_ID, R2_BUCKET.

- Uploads only files missing in the bucket or with different content (size, then MD5/ETag).
- Refuses to run if the bucket would exceed 8 GB (80% of the 10 GB free tier, owner rule) or if the
  upload would need more than 500k write operations this run (free tier: 1M/month).
- --delete-obsolete removes objects that are not in MEDIA_DIR (after a new catalog).
"""
import mimetypes
import hashlib
import os
import sys
from pathlib import Path

import boto3

ACCOUNT = os.environ.get("R2_ACCOUNT_ID", "83a9f4b881d70b8cb2dc4349a7d1939e")
BUCKET = os.environ.get("R2_BUCKET", "osk-janiczek-media")
MAX_BYTES = 8 * 1024**3
MAX_WRITES = 500_000
TYPES = {".mp4": "video/mp4", ".webp": "image/webp", ".jpg": "image/jpeg"}


def main(media_dir: str, dry_run: bool, delete_obsolete: bool) -> None:
    s3 = boto3.client(
        "s3",
        endpoint_url=f"https://{ACCOUNT}.r2.cloudflarestorage.com",
        aws_access_key_id=os.environ["R2_ACCESS_KEY_ID"],
        aws_secret_access_key=os.environ["R2_SECRET_ACCESS_KEY"],
        region_name="auto",
    )
    remote, etags = {}, {}
    for page in s3.get_paginator("list_objects_v2").paginate(Bucket=BUCKET):
        for o in page.get("Contents", []):
            remote[o["Key"]] = o["Size"]
            etags[o["Key"]] = o.get("ETag", "").strip('"')

    local = {p.name: p for p in Path(media_dir).iterdir() if p.suffix in TYPES}
    def changed(k: str, p: Path) -> bool:
        if remote.get(k) != p.stat().st_size:
            return True
        # Same size: compare content (single-part R2 uploads use the MD5 as ETag).
        return hashlib.md5(p.read_bytes()).hexdigest() != etags.get(k)

    todo = [p for k, p in sorted(local.items()) if changed(k, p)]
    obsolete = [k for k in remote if k not in local] if delete_obsolete else []

    final = sum(remote.values()) - sum(remote[k] for k in obsolete)
    final += sum(p.stat().st_size - remote.get(p.name, 0) for p in todo)
    print(f"remote {len(remote)} objects {sum(remote.values())/1e9:.2f} GB; upload {len(todo)}; delete {len(obsolete)}; final {final/1e9:.2f} GB")
    if final > MAX_BYTES:
        sys.exit(f"STOP: bucket would hold {final/1e9:.2f} GB, over the 8 GB safety limit (80% of free tier). Ask the owner first.")
    if len(todo) + len(obsolete) > MAX_WRITES:
        sys.exit("STOP: too many write operations for one run. Ask the owner first.")
    if dry_run:
        return

    for i, p in enumerate(todo, 1):
        ctype = TYPES.get(p.suffix) or mimetypes.guess_type(p.name)[0] or "application/octet-stream"
        s3.upload_file(str(p), BUCKET, p.name, ExtraArgs={"ContentType": ctype, "CacheControl": "public, max-age=31536000, immutable"})
        if i % 100 == 0:
            print(f"{i}/{len(todo)}", flush=True)
    for i in range(0, len(obsolete), 1000):
        s3.delete_objects(Bucket=BUCKET, Delete={"Objects": [{"Key": k} for k in obsolete[i:i + 1000]]})
    print("done")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    main(args[0], "--dry-run" in sys.argv, "--delete-obsolete" in sys.argv)
