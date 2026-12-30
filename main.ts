// Boost X entry for the 29 December 2026 edition (boost-x-daily-20261229-2000).
//
// This little program has one job: take the POSTS.json sitting next to it,
// make sure it actually looks like a posts file, and drop an exact copy into
// the output folder make.fun expects. No dependencies, nothing fancy —
// just Node's built-ins and a careful read-back check at the end so a
// truncated or mangled copy never passes silently.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POSTS.json");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : join(here, "out");
const destinationPath = join(outputDir, "POSTS.json");

function fail(reason: string): never {
  process.stderr.write(`boost-x 2026-12-29: ${reason}\n`);
  process.exit(1);
}

// Read the original bytes first — we copy them as-is, formatting included.
let original: Buffer;
try {
  original = readFileSync(sourcePath);
} catch (err) {
  fail(`could not read POSTS.json (${(err as Error).message})`);
}

// Sanity-check the shape before copying anything anywhere.
let parsed: unknown;
try {
  parsed = JSON.parse(original.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object");
}
if (!Array.isArray((parsed as { posts?: unknown }).posts)) {
  fail('POSTS.json must contain a "posts" array');
}
// Every entry in that array should be a non-empty string (a post link).
// Catching a stray number or blank entry here beats submitting a file
// that make.fun would reject later for a less obvious reason.
const posts = (parsed as { posts: unknown[] }).posts;
for (const [index, entry] of posts.entries()) {
  if (typeof entry !== "string" || entry.trim() === "") {
    fail(`POSTS.json posts[${index}] must be a non-empty string`);
  }
}

// Copy byte-for-byte, creating the output directory if it is missing.
try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(destinationPath, original);
} catch (err) {
  fail(`could not write the copy (${(err as Error).message})`);
}

// Read the copy back and compare it against the original, byte by byte.
let copied: Buffer;
try {
  copied = readFileSync(destinationPath);
} catch (err) {
  fail(`could not read the copy back (${(err as Error).message})`);
}
if (!copied.equals(original)) {
  fail("the copy does not match the original POSTS.json");
}

// Success is silent: no output, exit code 0.
