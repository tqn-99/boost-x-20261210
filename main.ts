// Boost-X Daily 20261210 entry for make.fun (boost-x-daily-20261210-2000).
//
// The entry itself lives on X: four quote posts from @Anusahaa, each one
// quoting a different @makefunai pool post at or above the floor post
// 2130517402744131860, each carrying its own play code. The house reads the
// engagement score straight from X, so this program has exactly one job:
// validate POSTS.json (the list of our four post URLs) and copy it,
// byte-for-byte, into the output directory where the grader expects it.
//
// Contract:
//   - input : $MAKEFUN_BOT_DIR/POSTS.json   (default bot dir: /bot)
//   - output: $MAKEFUN_OUTPUT_DIR/POSTS.json (default output dir: /output)
//   - exit 0 on success, exit 1 with a stderr message on any problem.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A valid entry post URL: https://x.com/<handle>/status/<digits>
// (twitter.com is accepted as the same host under its old name).
const STATUS_URL = /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`boost-x-20261210: ${message}`);
  process.exit(1);
}

// --- read the raw bytes first: the copy must be byte-for-byte identical ---
const sourcePath = join(botDir, "POSTS.json");
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  fail(`cannot read ${sourcePath}`);
}

// --- parse and validate the shape before copying anything ---
let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object like {"posts": [...]}');
}

const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array of post URLs');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must hold 1 to 4 URLs, got ${posts.length}`);
}

// The house reads a duplicated post only once, but a clean entry must not
// list the same post URL twice — reject duplicates outright.
const seenPosts = new Set<unknown>();
for (const post of posts) {
  if (seenPosts.has(post)) {
    fail(`duplicate post URL in "posts": ${JSON.stringify(post)}`);
  }
  seenPosts.add(post);
}

for (const post of posts) {
  if (typeof post !== "string" || !STATUS_URL.test(post)) {
    fail(`invalid X status URL: ${JSON.stringify(post)}`);
  }
}

// The house rejects an entry whose posts are not all from the same account
// as the first post, so verify every URL carries the same X handle
// (handles are case-insensitive on X).
const handles = posts.map((post) => (post as string).split("/")[3].toLowerCase());
for (const handle of handles) {
  if (handle !== handles[0]) {
    fail(
      `all posts must come from the same X account: @${handles[0]} vs @${handle}`,
    );
  }
}

// --- all checks passed: mirror the file into the output directory ---
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);

console.log(`boost-x-20261210: copied ${posts.length} post URL(s) to ${outputDir}/POSTS.json`);
