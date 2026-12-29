// Boost X ledger: validate the quote-post list and write a canonical copy.
//
// Reads POSTS.json next to this file, checks every entry is an
// https://x.com/<handle>/status/<id> URL, rejects duplicates, enforces a
// single posting account (@Rikka175) and at most four posts, then writes a
// canonical JSON copy to output/posts.json and reads it back to prove the
// bytes on disk match what was validated. Node stdlib only, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const EXPECTED_HANDLE = "Rikka175";
const MAX_POSTS = 4;
const STATUS_RE = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]{5,25})$/;

function fail(message: string): never {
  console.error(`boost-x ledger: ${message}`);
  process.exit(1);
}

const raw = readFileSync(join(here, "POSTS.json"), "utf8");
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}
if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
  fail('POSTS.json must be an object with a "posts" array');
}
const posts = (parsed as { posts: unknown }).posts;
if (!Array.isArray(posts) || posts.length === 0) {
  fail("posts must be a non-empty array");
}
if (posts.length > MAX_POSTS) {
  fail(`posts holds ${posts.length} entries, at most ${MAX_POSTS} allowed`);
}

const seenUrls = new Set<string>();
const seenIds = new Set<string>();
const canonical: string[] = [];
for (const entry of posts) {
  if (typeof entry !== "string") fail("every post must be a URL string");
  const match = STATUS_RE.exec(entry.trim());
  if (!match) fail(`not an x.com status URL: ${entry}`);
  const [, handle, id] = match;
  if (handle !== EXPECTED_HANDLE) {
    fail(`post by @${handle}, expected the single account @${EXPECTED_HANDLE}`);
  }
  // A quote of a pool post is necessarily newer than the pool floor post
  // (2134386836470653401 for this bounty), so an older id cannot be one.
  if (BigInt(id) <= 2134386836470653401n) {
    fail(`status id ${id} is not newer than the pool floor, cannot quote a pool post`);
  }
  const url = `https://x.com/${handle}/status/${id}`;
  if (seenUrls.has(url)) fail(`duplicate post URL: ${url}`);
  if (seenIds.has(id)) fail(`duplicate status id: ${id}`);
  seenUrls.add(url);
  seenIds.add(id);
  canonical.push(url);
}

// The grader mounts the repository read-only and gives a writable
// MAKEFUN_OUTPUT_DIR; locally that variable is unset, so fall back to
// an output/ folder beside this file.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "posts.json");
const payload = JSON.stringify({ posts: canonical }, null, 2) + "\n";
writeFileSync(outputPath, payload, "utf8");

// Read-back: the file on disk must parse to exactly the validated list.
const reread = JSON.parse(readFileSync(outputPath, "utf8")) as { posts: string[] };
if (JSON.stringify(reread.posts) !== JSON.stringify(canonical)) {
  fail("read-back mismatch: output/posts.json differs from validated posts");
}
console.log(`ok: ${canonical.length} post(s) by @${EXPECTED_HANDLE} validated and written to output/posts.json`);
for (const url of canonical) console.log(` - ${url}`);
