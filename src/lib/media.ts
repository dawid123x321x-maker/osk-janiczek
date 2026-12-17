import "server-only";
import { createHash, createHmac } from "node:crypto";

const ACCOUNT = process.env.R2_ACCOUNT_ID ?? "83a9f4b881d70b8cb2dc4349a7d1939e";
const BUCKET = process.env.R2_BUCKET ?? "osk-janiczek-media";
const HOST = `${ACCOUNT}.r2.cloudflarestorage.com`;

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");
const hmac = (key: Buffer | string, s: string) => createHmac("sha256", key).update(s).digest();
const enc = (s: string) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

/**
 * Short-lived signed GET link to a private R2 object (SigV4 query signing).
 * Valid for 60 to 70 minutes after the page is rendered: a whole exam (up to 25 min) or a long
 * practice series must not outlive its links, because videos are only fetched when shown.
 * Returns null when R2 keys are not configured, so pages still render without media.
 */
export function signedMediaUrl(key: string, expiresSeconds = 3600, now = new Date()): string | null {
  const accessKey = process.env.R2_ACCESS_KEY_ID;
  const secret = process.env.R2_SECRET_ACCESS_KEY;
  if (!accessKey || !secret || !key) return null;

  // Round the timestamp down to 10 minutes so the same link is reused (browser cache, fewer R2 reads).
  const t = new Date(Math.floor(now.getTime() / 600_000) * 600_000);
  const amzDate = t.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const day = amzDate.slice(0, 8);
  const scope = `${day}/auto/s3/aws4_request`;
  const path = `/${BUCKET}/${key.split("/").map(enc).join("/")}`;

  const query = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${accessKey}/${scope}`],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(expiresSeconds + 600)],
    ["X-Amz-SignedHeaders", "host"],
  ]
    .map(([k, v]) => `${enc(k)}=${enc(v)}`)
    .sort()
    .join("&");

  const canonical = ["GET", path, query, `host:${HOST}\n`, "host", "UNSIGNED-PAYLOAD"].join("\n");
  const toSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256(canonical)].join("\n");
  const kSigning = hmac(hmac(hmac(hmac(`AWS4${secret}`, day), "auto"), "s3"), "aws4_request");
  const signature = createHmac("sha256", kSigning).update(toSign).digest("hex");
  return `https://${HOST}${path}?${query}&X-Amz-Signature=${signature}`;
}

/** Poster frame stored next to each video (same key, .jpg). */
export function posterKey(mediaKey: string) {
  return mediaKey.endsWith(".mp4") ? mediaKey.replace(/\.mp4$/, ".jpg") : null;
}
